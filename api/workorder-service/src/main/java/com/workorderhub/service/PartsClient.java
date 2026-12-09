package com.workorderhub.service;

import java.math.BigDecimal;
import java.util.Map;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;
import org.springframework.web.client.RestClientException;

/**
 * Talks to the Python parts service for prices and stock reservations.
 */
@Service
public class PartsClient {

    private static final Logger LOG = LoggerFactory.getLogger(PartsClient.class);

    private final RestClient client;

    public PartsClient(@Value("${workorderhub.parts-service-url:http://localhost:8090}") String baseUrl,
                       @Value("${workorderhub.parts-service-token:}") String token) {
        this.client = RestClient.builder()
                .baseUrl(baseUrl)
                .defaultHeader("Authorization", "Bearer " + token)
                .build();
    }

    public BigDecimal sellPrice(String sku) {
        try {
            Map<?, ?> body = client.get().uri("/parts/{sku}/price", sku).retrieve().body(Map.class);
            Object price = body == null ? null : body.get("sell_price");
            return price == null ? null : new BigDecimal(price.toString());
        } catch (RestClientException ex) {
            LOG.warn("Price lookup failed for {}: {}", sku, ex.getMessage());
            return null;
        }
    }

    public boolean reserve(String sku, int quantity, String workOrderNumber) {
        try {
            client.post().uri("/reservations")
                    .contentType(MediaType.APPLICATION_JSON)
                    .body(Map.of("sku", sku, "quantity", quantity, "reference", workOrderNumber))
                    .retrieve()
                    .toBodilessEntity();
            return true;
        } catch (RestClientException ex) {
            LOG.warn("Reservation failed for {} x{}: {}", sku, quantity, ex.getMessage());
            return false;
        }
    }
}
