package com.travelcraft.app.config;

import java.io.IOException;
import java.io.InputStream;
import java.nio.file.Files;
import java.nio.file.Path;

import com.google.auth.oauth2.GoogleCredentials;
import com.google.cloud.firestore.Firestore;
import com.google.firebase.FirebaseApp;
import com.google.firebase.FirebaseOptions;
import com.google.firebase.cloud.FirestoreClient;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.boot.ApplicationRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Condition;
import org.springframework.context.annotation.ConditionContext;
import org.springframework.context.annotation.Conditional;
import org.springframework.context.annotation.Configuration;
import org.springframework.core.type.AnnotatedTypeMetadata;
import org.springframework.util.StringUtils;

/**
 * Firebase Admin SDK の初期化。
 *
 * <p>サービスアカウント鍵が見つからない場合は Bean を作らずに起動を継続する。
 * Firebase プロジェクトを作る前でも {@code bootRun} が通るようにするため。
 */
@Configuration
public class FirebaseConfig {

	private static final Logger log = LoggerFactory.getLogger(FirebaseConfig.class);

	static final String PATH_PROPERTY = "firebase.service-account-path";

	static final String ADC_ENV = "GOOGLE_APPLICATION_CREDENTIALS";

	@Bean
	@Conditional(CredentialsAvailable.class)
	FirebaseApp firebaseApp(org.springframework.core.env.Environment env) throws IOException {
		// devtools の再起動時に二重初期化しないようにする。
		if (!FirebaseApp.getApps().isEmpty()) {
			return FirebaseApp.getInstance();
		}

		Path keyPath = resolveKeyPath(env.getProperty(PATH_PROPERTY), System.getenv(ADC_ENV));
		GoogleCredentials credentials;
		try (InputStream in = Files.newInputStream(keyPath)) {
			credentials = GoogleCredentials.fromStream(in);
		}

		FirebaseOptions.Builder options = FirebaseOptions.builder().setCredentials(credentials);
		String projectId = env.getProperty("firebase.project-id");
		if (StringUtils.hasText(projectId)) {
			options.setProjectId(projectId);
		}

		log.info("Initializing Firebase with credentials at {}", keyPath);
		return FirebaseApp.initializeApp(options.build());
	}

	@Bean
	@Conditional(CredentialsAvailable.class)
	Firestore firestore(FirebaseApp firebaseApp) {
		return FirestoreClient.getFirestore(firebaseApp);
	}

	/**
	 * Firebase が使える状態かどうかを起動ログに残す。
	 */
	@Bean
	ApplicationRunner firebaseStatusLogger(ObjectProvider<FirebaseApp> firebaseApps) {
		return args -> {
			FirebaseApp app = firebaseApps.getIfAvailable();
			if (app == null) {
				log.warn("""
						Firebase is DISABLED: no service account key found. \
						Set {} (mapped from FIREBASE_SERVICE_ACCOUNT_PATH) in application.yml first, \
						or set {} directly as a fallback. \
						The application will run without Firestore.""", PATH_PROPERTY, ADC_ENV);
			}
			else {
				log.info("Firebase is ENABLED (project: {})", app.getOptions().getProjectId());
			}
		};
	}

	private static Path resolveKeyPath(String configuredPath, String adcPath) {
		if (StringUtils.hasText(configuredPath)) {
			return Path.of(configuredPath);
		}
		return Path.of(adcPath);
	}

	/**
	 * 鍵ファイルが実在するときだけ Firebase の Bean を登録する条件。
	 */
	static class CredentialsAvailable implements Condition {

		@Override
		public boolean matches(ConditionContext context, AnnotatedTypeMetadata metadata) {
			String configured = context.getEnvironment().getProperty(PATH_PROPERTY);
			if (exists(configured)) {
				return true;
			}
			return exists(System.getenv(ADC_ENV));
		}

		private boolean exists(String path) {
			return StringUtils.hasText(path) && Files.isRegularFile(Path.of(path));
		}

	}

}
