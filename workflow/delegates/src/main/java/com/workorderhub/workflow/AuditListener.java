package com.workorderhub.workflow;

import org.camunda.bpm.engine.delegate.DelegateExecution;
import org.camunda.bpm.engine.delegate.ExecutionListener;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/**
 * Logs every finished step so operations can follow a work order through the process.
 */
public class AuditListener implements ExecutionListener {

    private static final Logger LOG = LoggerFactory.getLogger(AuditListener.class);

    @Override
    public void notify(DelegateExecution execution) {
        LOG.info("process={} step={} workOrder={} business_key={}",
                execution.getProcessDefinitionId(),
                execution.getCurrentActivityId(),
                execution.getVariable("workOrderId"),
                execution.getProcessBusinessKey());
    }
}
