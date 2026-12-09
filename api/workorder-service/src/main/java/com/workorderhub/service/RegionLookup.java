package com.workorderhub.service;

import java.util.HashMap;
import java.util.Map;

/**
 * Maps a site's city to the service region used for rates, holidays and crews.
 */
final class RegionLookup {

    private static final Map<String, String> CITY_TO_REGION = new HashMap<>();

    static {
        put("NORTH", "NEWCASTLE", "LEEDS", "YORK", "SUNDERLAND", "DURHAM", "MIDDLESBROUGH", "HULL");
        put("SOUTH", "BRIGHTON", "SOUTHAMPTON", "PORTSMOUTH", "READING", "GUILDFORD", "CANTERBURY", "DOVER");
        put("EAST", "NORWICH", "CAMBRIDGE", "IPSWICH", "COLCHESTER", "PETERBOROUGH", "CHELMSFORD");
        put("WEST", "BRISTOL", "EXETER", "PLYMOUTH", "BATH", "GLOUCESTER", "CARDIFF", "SWANSEA");
        put("CENTRAL", "BIRMINGHAM", "COVENTRY", "LEICESTER", "NOTTINGHAM", "DERBY", "WOLVERHAMPTON", "LONDON");
    }

    private RegionLookup() {
    }

    private static void put(String region, String... cities) {
        for (String city : cities) {
            CITY_TO_REGION.put(city, region);
        }
    }

    static String regionForCity(String city) {
        return CITY_TO_REGION.getOrDefault(city, "CENTRAL");
    }
}
