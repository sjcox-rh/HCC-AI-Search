export const DEMO_SEARCH_QUERY = 'RHEL 10 migration image mode';

export const RHEL10_MIGRATION_DOC_TITLE = 'Upgrading RHEL 9 systems to RHEL 10';

export const RHEL10_MIGRATION_DOC_HEADING = 'Upgrading RHEL 9 systems to RHEL 10';

export const LIGHTSPEED_CONTEXT_PILL =
  'Context: RHEL 10 Upgrade Guide + 42 Registered RHEL 9 Hosts';

export const READY_UPGRADE_CONTEXT_PILL = 'Context: 5 RHEL 9 systems ready for RHEL 10';

export const READY_UPGRADE_MESSAGE =
  'We found these 5 systems that are ready to be upgraded to RHEL 10.';

export interface ReadyUpgradeSystem {
  name: string;
  detail: string;
}

export const READY_UPGRADE_SYSTEMS: ReadyUpgradeSystem[] = [
  { name: 'prod-web-rhel94-east-01.corp.moneyinc.example', detail: 'RHEL 9.4 · web · pre-upgrade report passed' },
  { name: 'ip-10-42-118-37.us-east-1.aws.redhat.com', detail: 'RHEL 9.4 · cloud · pre-upgrade report passed' },
  { name: 'rhqe_pk_7c41a9e2-rhel94.batch.moneyinc.example', detail: 'RHEL 9.4 · batch · pre-upgrade report passed' },
  { name: 'payments-api-rhel94-03.internal.moneyinc.example', detail: 'RHEL 9.4 · API · pre-upgrade report passed' },
  { name: 'observability-collector-rhel94-02.ne-prod.example', detail: 'RHEL 9.4 · observability · pre-upgrade report passed' },
];

export const ANSIBLE_PLAYBOOK_SNIPPET = `---
- name: Verify x86-64-v3 CPU flags across RHEL hosts
  hosts: rhel_inventory
  gather_facts: true
  tasks:
    - name: Collect CPU flags
      ansible.builtin.shell: |
        grep -m1 '^flags' /proc/cpuinfo | tr ' ' '\\n' | sort -u
      register: cpu_flags
      changed_when: false

    - name: Assert required x86-64-v3 flags (avx, avx2, bmi1, bmi2, fma, movbe)
      ansible.builtin.assert:
        that:
          - "'avx' in cpu_flags.stdout_lines"
          - "'avx2' in cpu_flags.stdout_lines"
          - "'bmi1' in cpu_flags.stdout_lines"
          - "'bmi2' in cpu_flags.stdout_lines"
          - "'fma' in cpu_flags.stdout_lines"
          - "'movbe' in cpu_flags.stdout_lines"
        fail_msg: "Host {{ inventory_hostname }} lacks x86-64-v3 baseline"
        success_msg: "Host {{ inventory_hostname }} meets x86-64-v3 baseline"
`;

export type DemoStep = 1 | 2 | 3;

export const DEMO_STEPS: { step: DemoStep; label: string }[] = [
  { step: 1, label: '1. Search RHEL 10' },
  { step: 2, label: '2. Help Panel Context' },
  { step: 3, label: '3. Lightspeed Fleet Action' },
];

export const PROTOTYPE_VERSION_LABEL = 'V2.2 Search and Help';
