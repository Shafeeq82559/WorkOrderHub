package com.workorderhub.workflow;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.time.Duration;
import org.camunda.bpm.engine.delegate.BpmnError;
import org.camunda.bpm.engine.delegate.DelegateExecution;
import org.camunda.bpm.engine.delegate.JavaDelegate;

/**
 * Base for service tasks that call the work order API. Subclasses name the endpoint.
 */
public abstract class CallApiDelegate implements JavaDelegate {

    private static final HttpClient HTTP = HttpClient.newBuilder().connectTimeout(Duration.ofSeconds(10)).build();

    protected abstract String path(DelegateExecution execution);

    protected String baseUrl() {
        String url = System.getenv("WORKORDER_API_URL");
        return url == null ? "http://localhost:8080" : url;
    }

    @Override
    public void execute(DelegateExecution execution) throws Exception {
        HttpRequest request = HttpRequest.newBuilder(URI.create(baseUrl() + path(execution)))
                .timeout(Duration.ofSeconds(30))
                .header("X-User-Email", "workflow@workorderhub.test")
                .POST(HttpRequest.BodyPublishers.noBody())
                .build();
        HttpResponse<String> response = HTTP.send(request, HttpResponse.BodyHandlers.ofString());
        if (response.statusCode() >= 400) {
            throw new BpmnError("API_" + response.statusCode(), response.body());
        }
        execution.setVariable(execution.getCurrentActivityId() + "Response", response.body());
    }
}
