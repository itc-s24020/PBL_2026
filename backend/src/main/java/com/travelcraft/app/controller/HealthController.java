package com.travelcraft.app.controller;

import java.util.Map;

import com.google.firebase.FirebaseApp;

import org.springframework.beans.factory.ObjectProvider;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/**
 * フロントエンドとの疎通確認用エンドポイント。
 */
@RestController
@RequestMapping("/api")
public class HealthController {

	private final ObjectProvider<FirebaseApp> firebaseApps;

	public HealthController(ObjectProvider<FirebaseApp> firebaseApps) {
		this.firebaseApps = firebaseApps;
	}

	@GetMapping("/health")
	public Map<String, Object> health() {
		return Map.of(
				"status", "ok",
				"service", "travelcraft-backend",
				"firebase", this.firebaseApps.getIfAvailable() != null);
	}

}
