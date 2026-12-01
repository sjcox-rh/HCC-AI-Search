import * as React from 'react';
import { Button, CodeBlock, CodeBlockCode, List, ListItem, Tooltip } from '@patternfly/react-core';
import {
  ChatbotContent,
  ChatbotFooter,
  ChatbotFootnote,
  ChatbotWelcomePrompt,
  DeepThinking,
  Message,
  MessageBar,
  MessageBox,
} from '@patternfly/chatbot';
import { ExternalLinkAltIcon, InfoCircleIcon } from '@patternfly/react-icons';
import '@patternfly/chatbot/dist/css/main.css';
import { ANSIBLE_PLAYBOOK_SNIPPET, READY_UPGRADE_SYSTEMS } from './demoFlowData';
import { useDemoFlowOptional } from './DemoFlowContext';
import './DemoFlow.css';

const ACTION_CHIPS = [
  {
    id: 'playbook',
    label: 'Generate Ansible playbook to verify x86-64-v3 flags across all hosts',
  },
  {
    id: 'image-builder',
    label: 'Create RHEL 10 Image Mode template in Image Builder',
  },
  {
    id: 'export-csv',
    label: 'Export incompatible host inventory to CSV',
  },
] as const;

const WELCOME_PROMPTS = [
  { title: 'Tell me about Ask Red Hat.' },
  { title: 'What technologies are used in Ask Red Hat?' },
];

const GREETING =
  'Hello Hallo Hola Bonjour こんにちは Olá مرحباً Ahoj Ciao 안녕하세요 Hallo 你好\n\nGet answers from our library of support resources.';

const GREETING_TIMESTAMP = '17/11/2026 11:01:44';
const UPGRADE_TIMESTAMP = '01/12/2026 14:38:44';
const CHAT_USER_NAME = 'Ned';
const CHAT_BOT_NAME = 'Ask Red Hat';
const MIGRATE_PROMPT = 'I want to migrate the 5 systems on my screen to rhel 10';

const botMessage = {
  role: 'bot' as const,
  name: CHAT_BOT_NAME,
  botWord: 'AI',
  isAvatarHidden: true,
  isMetadataVisible: true,
};

const userMessage = {
  role: 'user' as const,
  name: CHAT_USER_NAME,
  alignment: 'end' as const,
  isAvatarHidden: true,
  isMetadataVisible: true,
};

interface ChatTurn {
  id: string;
  role: 'user' | 'bot';
  content: string;
  timestamp: string;
}

export const LightspeedChatPanel: React.FunctionComponent = () => {
  const demo = useDemoFlowOptional();
  const isDemoActive = Boolean(demo?.lightspeedActive);
  const phase = demo?.lightspeedPhase ?? 'idle';
  const selectedChip = demo?.selectedChip;
  const isReadyUpgrade = isDemoActive && demo?.lightspeedScript === 'ready-upgrade';
  const [turns, setTurns] = React.useState<ChatTurn[]>([]);
  const [upgradeChoice, setUpgradeChoice] = React.useState<'yes' | 'no' | null>(null);
  const [recommendationsReady, setRecommendationsReady] = React.useState(false);

  React.useEffect(() => {
    if (!isReadyUpgrade || phase === 'analyzing') {
      setUpgradeChoice(null);
      setRecommendationsReady(false);
    }
  }, [isReadyUpgrade, phase]);

  React.useEffect(() => {
    if (upgradeChoice !== 'yes') {
      return undefined;
    }
    const timer = window.setTimeout(() => setRecommendationsReady(true), 2500);
    return () => window.clearTimeout(timer);
  }, [upgradeChoice]);

  const sendMessage = (message: string | number) => {
    const text = String(message).trim();
    if (!text) {
      return;
    }
    const now = new Date();
    const pad = (value: number) => String(value).padStart(2, '0');
    const timestamp = `${pad(now.getDate())}/${pad(now.getMonth() + 1)}/${now.getFullYear()} ${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
    setTurns((current) => [
      ...current,
      { id: `user-${current.length}`, role: 'user', content: text, timestamp },
      {
        id: `bot-${current.length}`,
        role: 'bot',
        content: 'Get answers from our library of support resources.',
        timestamp,
      },
    ]);
  };

  return (
    <div className="demo-flow-chat">
      <div className="demo-flow-chat__stage">
        <ChatbotContent>
          <MessageBox ariaLabel="Ask Red Hat conversation">
            {!isReadyUpgrade && (
              <ChatbotWelcomePrompt
                title="Hello, sjcox@redhat.com"
                description="How may I help you today?"
                prompts={WELCOME_PROMPTS.map((prompt) => ({
                  title: prompt.title,
                  onClick: () => sendMessage(prompt.title),
                }))}
              />
            )}
            {!isReadyUpgrade && (
              <Message {...botMessage} timestamp={GREETING_TIMESTAMP} content={GREETING} />
            )}

            {turns.map((turn) => (
              <Message
                key={turn.id}
                {...(turn.role === 'user' ? userMessage : botMessage)}
                timestamp={turn.timestamp}
                content={turn.content}
              />
            ))}

            {isDemoActive && !isReadyUpgrade && demo?.fleetQuestion && (
              <Message {...userMessage} content={demo.fleetQuestion} />
            )}

            {isDemoActive && !isReadyUpgrade && phase === 'analyzing' && (
              <Message {...botMessage} isLoading content="" aria-label="Lightspeed is analyzing" />
            )}

            {isReadyUpgrade && (
              <>
                <Message
                  {...userMessage}
                  timestamp={UPGRADE_TIMESTAMP}
                  content={demo?.fleetQuestion?.trim() || MIGRATE_PROMPT}
                />
                <DeepThinking
                  toggleContent="Extracting inventory metadata..."
                  isDefaultExpanded={false}
                  isLoading={phase === 'analyzing'}
                  body="Matched the systems on this screen to inventory records that can move to RHEL 10.0."
                />
              </>
            )}

            {isReadyUpgrade && (phase === 'ready' || phase === 'playbook') && (
              <Message {...botMessage} timestamp={UPGRADE_TIMESTAMP}>
                <p>
                  Confirm migration scope – <strong>RHEL 10.0</strong> target for:
                </p>
                <List aria-label="Systems in the migration scope">
                  {READY_UPGRADE_SYSTEMS.map((system) => (
                    <ListItem key={system.name}>
                      <Button variant="link" isInline className="demo-flow-chat__system-link">
                        {system.name}
                      </Button>
                    </ListItem>
                  ))}
                </List>
                <p>Proceed with these five systems?</p>
                <div className="demo-flow-chat__choices" role="group" aria-label="Confirm these systems">
                  <Button variant="secondary" onClick={() => setUpgradeChoice('yes')}>
                    Yes
                  </Button>
                  <Button variant="secondary" onClick={() => setUpgradeChoice('no')}>
                    No
                  </Button>
                </div>
              </Message>
            )}

            {isReadyUpgrade && upgradeChoice === 'yes' && (
              <>
                <Message {...userMessage} timestamp={UPGRADE_TIMESTAMP} content="Yes" />
                <DeepThinking
                  key={recommendationsReady ? 'recommendations-ready' : 'recommendations-loading'}
                  toggleContent="Generating upgrade recommendations..."
                  isDefaultExpanded={recommendationsReady}
                  isLoading={!recommendationsReady}
                  body={
                    recommendationsReady ? (
                      <List component="ol" aria-label="Upgrade recommendations">
                        <ListItem>Confirm a maintenance window and take a snapshot or backup of each system.</ListItem>
                        <ListItem>Run the in-place Leapp upgrade from RHEL 9 to RHEL 10.</ListItem>
                        <ListItem>After reboot, confirm each system reports RHEL 10 and that its services are healthy.</ListItem>
                      </List>
                    ) : undefined
                  }
                />
              </>
            )}

            {isReadyUpgrade && upgradeChoice === 'no' && (
              <>
                <Message {...userMessage} timestamp={UPGRADE_TIMESTAMP} content="No" />
                <Message {...botMessage} timestamp={UPGRADE_TIMESTAMP}>
                  Understood. Tell me which of these systems to leave out, or name a different RHEL 10 target.
                </Message>
              </>
            )}

            {isDemoActive && !isReadyUpgrade && (phase === 'ready' || phase === 'playbook') && (
              <>
                <Message
                  {...botMessage}
                  content={
                    'I reviewed your **42** registered systems against the RHEL 10 hardware and deployment criteria from the guide:\n\n' +
                    '- **36 hosts:** Compatible for direct in-place upgrade or image-mode rebase.\n' +
                    '- **6 hosts:** Incompatible CPU architecture (pre-Haswell / x86-64-v2 detected).\n\n' +
                    'How would you like to proceed?'
                  }
                />
                <div className="demo-flow-chat__chips" role="group" aria-label="Lightspeed suggested actions">
                  {ACTION_CHIPS.map((chip) => (
                    <Button
                      key={chip.id}
                      variant={selectedChip === chip.id ? 'primary' : 'secondary'}
                      className="demo-flow-chat__chip"
                      onClick={() => demo?.selectActionChip(chip.id)}
                    >
                      {chip.label}
                    </Button>
                  ))}
                </div>
              </>
            )}

            {isDemoActive && phase === 'playbook' && selectedChip === 'playbook' && (
              <Message {...botMessage}>
                <p>
                  Generated a verification playbook from the guide&apos;s x86-64-v3 requirement. Review the sample
                  task, then open it in Automation Execution:
                </p>
                <CodeBlock className="demo-flow-chat__code">
                  <CodeBlockCode>{ANSIBLE_PLAYBOOK_SNIPPET}</CodeBlockCode>
                </CodeBlock>
                <Button variant="link" isInline icon={<ExternalLinkAltIcon />} iconPosition="end">
                  Open in Automation Execution
                </Button>
              </Message>
            )}

            {isDemoActive && selectedChip === 'image-builder' && (
              <Message
                {...botMessage}
                content="Drafted a RHEL 10 Image Mode (bootc) template in Image Builder with x86_64 baseline and OpenSSL 3.2 crypto policy defaults. Ready to open Image Builder when you are."
              />
            )}

            {isDemoActive && selectedChip === 'export-csv' && (
              <Message
                {...botMessage}
                content="Exported the 6 incompatible hosts to CSV (hostname, architecture baseline, owner, last check-in). Download is ready for your upgrade planning workspace."
              />
            )}
          </MessageBox>
        </ChatbotContent>

        <ChatbotFooter>
          <MessageBar
            onSendMessage={sendMessage}
            placeholder="Send a message ..."
            alwayShowSendButton
            hasAttachButton={false}
            hasMicrophoneButton={false}
            aria-label="Send a message"
          />
          <div className="demo-flow-chat__disclaimer">
            <ChatbotFootnote label="Always review AI-generated content prior to use." />
            <Tooltip content="Review AI-generated content before you use it.">
              <Button
                variant="plain"
                aria-label="About reviewing AI-generated content"
                className="demo-flow-chat__disclaimer-info"
              >
                <InfoCircleIcon />
              </Button>
            </Tooltip>
          </div>
        </ChatbotFooter>
      </div>
    </div>
  );
};
