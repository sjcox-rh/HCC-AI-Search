import * as React from 'react';
import { Alert, Breadcrumb, BreadcrumbItem, Button, Content } from '@patternfly/react-core';
import { MessageBar } from '@patternfly/chatbot';
import {
  BarsIcon,
  ExternalLinkAltIcon,
  OutlinedStarIcon,
  RhUiAiChatbotIcon,
  StarIcon,
} from '@patternfly/react-icons';
import { READY_UPGRADE_MESSAGE, RHEL10_MIGRATION_DOC_HEADING } from './demoFlowData';
import { useDemoFlowOptional } from './DemoFlowContext';
import './DemoFlow.css';

const UPGRADE_DOC_URL =
  'https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/10/html/upgrading_from_rhel_9_to_rhel_10/index';

interface Rhel10MigrationHelpContentProps {
  onBackToLearn?: () => void;
}

export const Rhel10MigrationHelpContent: React.FunctionComponent<Rhel10MigrationHelpContentProps> = ({
  onBackToLearn,
}) => {
  const demo = useDemoFlowOptional();
  const [isSaved, setIsSaved] = React.useState(false);

  const openFleetChat = (prompt?: string) => {
    demo?.analyzeFleetInLightspeed(prompt, 'ready-upgrade');
  };

  return (
    <div className="demo-flow-help">
      <div className="demo-flow-help__body">
        <div className="demo-flow-help__toolbar">
          <Breadcrumb className="demo-flow-help__breadcrumb">
            <BreadcrumbItem component="button" onClick={onBackToLearn}>
              Learn
            </BreadcrumbItem>
            <BreadcrumbItem isActive>
              <span className="demo-flow-help__crumb-current">{RHEL10_MIGRATION_DOC_HEADING}</span>
            </BreadcrumbItem>
          </Breadcrumb>
          <div className="demo-flow-help__toolbar-actions">
            <Button
              variant="plain"
              aria-label={isSaved ? 'Remove bookmark' : 'Bookmark this page'}
              aria-pressed={isSaved}
              onClick={() => setIsSaved((saved) => !saved)}
            >
              {isSaved ? <StarIcon className="demo-flow-help__star--saved" /> : <OutlinedStarIcon />}
            </Button>
            <Button
              variant="plain"
              component="a"
              href={UPGRADE_DOC_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open documentation in a new tab"
              icon={<ExternalLinkAltIcon />}
            />
          </div>
        </div>

        <Content className="demo-flow-help__article">
          <div className="demo-flow-help__title-row">
            <span className="demo-flow-help__contents-icon" aria-hidden="true">
              <BarsIcon />
            </span>
            <h1>{RHEL10_MIGRATION_DOC_HEADING}</h1>
          </div>
          <p>
            An in-place upgrade moves a registered Red Hat Enterprise Linux 9 system to RHEL 10 with Leapp.
            The system keeps its identity, subscriptions, and configuration, so you can upgrade in place
            instead of rebuilding the host.
          </p>
          <p>
            Leapp checks the system before the upgrade and reports any inhibitors you need to resolve. You
            can run the upgrade on the RHEL 9 host, or follow this guide from the Hybrid Cloud Console for
            systems that already have a passing pre-upgrade report.
          </p>
          <p>Use this guide when you are ready to move those systems to RHEL 10, including:</p>
          <ul>
            <li>You do not need to reinstall the operating system</li>
            <li>The system keeps its hostname, subscriptions, and configuration</li>
            <li>Services come back after reboot once you confirm they are healthy</li>
          </ul>
          <h2>Prerequisites</h2>
          <p>To upgrade a RHEL 9 system to RHEL 10 with Leapp, you need:</p>
          <ul>
            <li>
              A Red Hat account, or organizational equivalent, with access to the system in the Hybrid Cloud
              Console
            </li>
            <li>A valid RHEL subscription</li>
            <li>A passing pre-upgrade report</li>
          </ul>
          <h2>Prepare each system</h2>
          <p>Before you start Leapp, get each system ready for the maintenance window:</p>
          <ul>
            <li>Run the pre-upgrade report and resolve any inhibitors.</li>
            <li>Take a backup or snapshot and schedule a maintenance window.</li>
            <li>Check custom repositories and third-party modules before you start.</li>
          </ul>
          <h2>Verify after reboot</h2>
          <p>After the system reboots into RHEL 10, confirm the upgrade completed:</p>
          <ul>
            <li>Confirm the system reports RHEL 10.</li>
            <li>Check that critical services started and errata are current.</li>
            <li>Confirm the system reconnected to Red Hat Insights.</li>
          </ul>
        </Content>
      </div>

      <div className="demo-flow-help__composer" role="region" aria-label="Systems ready to upgrade">
        <Alert
          variant="info"
          isInline
          customIcon={<RhUiAiChatbotIcon />}
          className="demo-flow-help__fleet"
          title={
            <Button
              variant="link"
              isInline
              className="demo-flow-help__ready-link"
              onClick={() => openFleetChat()}
            >
              {READY_UPGRADE_MESSAGE}
            </Button>
          }
        />
        <MessageBar
          onSendMessage={(message) => openFleetChat(String(message))}
          placeholder="Send a message ..."
          alwayShowSendButton
          hasAttachButton={false}
          hasMicrophoneButton={false}
          aria-label="Ask about these systems"
        />
      </div>
    </div>
  );
};
