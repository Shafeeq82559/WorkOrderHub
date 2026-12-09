package com.workorderhub.config;

/**
 * The signed-in user, taken from the X-User-Email header that the SharePoint web part sends.
 */
public final class CurrentUser {

    public static final String HEADER = "X-User-Email";

    private CurrentUser() {
    }

    public static String normalise(String email) {
        if (email == null) {
            return "";
        }
        return email.trim().toLowerCase();
    }
}
