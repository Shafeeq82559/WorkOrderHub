package com.workorderhub.workflow;

import org.camunda.bpm.engine.delegate.DelegateExecution;

/**
 * Service task: POST /api/work-orders/{id}/complete.
 */
public class CompleteDelegate extends CallApiDelegate {

    @Override
    protected String path(DelegateExecution execution) {
        return "/api/work-orders/" + execution.getVariable("workOrderId") + "/complete";
    }
}
