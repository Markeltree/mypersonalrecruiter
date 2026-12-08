"use client";

import { useState } from "react";
import {
  Alert,
  Badge,
  Button,
  Card,
  Group,
  Modal,
  Paper,
  Select,
  SimpleGrid,
  Stack,
  Switch,
  Table,
  Tabs,
  Text,
  TextInput,
  Title,
  type MantineColor,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { notifications } from "@mantine/notifications";
import { IconBrandLinkedin, IconBuildingSkyscraper, IconMail, IconNetwork, IconPlus, IconSpeakerphone, IconShieldCheck } from "@tabler/icons-react";
import { PageHeader } from "@/components/ui";
import { outreach, partnerIntros, targetCompanies as seed, type TargetCompany } from "@/lib/mock";

const statusColor: Record<string, MantineColor> = {
  Researching: "gray",
  "Outreach sent": "blue",
  Replied: "cyan",
  "Meeting set": "grape",
  Applied: "green",
  Sent: "gray",
  Opened: "blue",
  Meeting: "green",
};
const priorityColor = { High: "red", Medium: "yellow", Low: "gray" } as const;

export default function CompaniesPage() {
  const [companies, setCompanies] = useState<TargetCompany[]>(seed);
  const [consent, setConsent] = useState<Record<string, boolean>>(Object.fromEntries(partnerIntros.map((p) => [p.id, p.consent])));
  const [addOpen, add] = useDisclosure(false);

  return (
    <>
      <PageHeader
        title="Companies & outreach"
        description="The companies you and Sarah are targeting, every message sent on your behalf, and introductions through our recruiting network."
      />

      <SimpleGrid cols={{ base: 2, md: 4 }} mb="lg">
        {[
          ["Target companies", companies.length],
          ["Messages sent", outreach.length],
          ["Reply rate", "40%"],
          ["Network intros", partnerIntros.filter((p) => p.consent).length],
        ].map(([l, v]) => (
          <Paper key={l as string} withBorder p="md">
            <Text size="xs" c="dimmed" tt="uppercase" fw={600}>
              {l}
            </Text>
            <Text fz={24} fw={700}>
              {v}
            </Text>
          </Paper>
        ))}
      </SimpleGrid>

      <Tabs defaultValue="targets">
        <Tabs.List mb="lg">
          <Tabs.Tab value="targets" leftSection={<IconBuildingSkyscraper size={16} />}>
            Target companies
          </Tabs.Tab>
          <Tabs.Tab value="outreach" leftSection={<IconSpeakerphone size={16} />}>
            Outreach log
          </Tabs.Tab>
          <Tabs.Tab value="network" leftSection={<IconNetwork size={16} />}>
            Recruiting network
          </Tabs.Tab>
        </Tabs.List>

        <Tabs.Panel value="targets">
          <Group justify="flex-end" mb="md">
            <Button leftSection={<IconPlus size={16} />} onClick={add.open}>
              Add company
            </Button>
          </Group>
          <Card p={0}>
            <Table.ScrollContainer minWidth={700}>
              <Table verticalSpacing="sm" horizontalSpacing="md" highlightOnHover>
                <Table.Thead>
                  <Table.Tr>
                    <Table.Th>Company</Table.Th>
                    <Table.Th>Industry</Table.Th>
                    <Table.Th>Priority</Table.Th>
                    <Table.Th>Contacts found</Table.Th>
                    <Table.Th>Status</Table.Th>
                    <Table.Th>Added by</Table.Th>
                  </Table.Tr>
                </Table.Thead>
                <Table.Tbody>
                  {companies.map((c) => (
                    <Table.Tr key={c.id}>
                      <Table.Td fw={600}>{c.name}</Table.Td>
                      <Table.Td>{c.industry}</Table.Td>
                      <Table.Td>
                        <Badge color={priorityColor[c.priority]} variant="dot">
                          {c.priority}
                        </Badge>
                      </Table.Td>
                      <Table.Td>{c.contacts}</Table.Td>
                      <Table.Td>
                        <Badge color={statusColor[c.status]}>{c.status}</Badge>
                      </Table.Td>
                      <Table.Td c="dimmed">{c.addedBy}</Table.Td>
                    </Table.Tr>
                  ))}
                </Table.Tbody>
              </Table>
            </Table.ScrollContainer>
          </Card>
        </Tabs.Panel>

        <Tabs.Panel value="outreach">
          <Card p={0} mb="lg">
            <Table.ScrollContainer minWidth={700}>
              <Table verticalSpacing="sm" horizontalSpacing="md">
                <Table.Thead>
                  <Table.Tr>
                    <Table.Th>To</Table.Th>
                    <Table.Th>Company</Table.Th>
                    <Table.Th>Channel</Table.Th>
                    <Table.Th>Template</Table.Th>
                    <Table.Th>Sent</Table.Th>
                    <Table.Th>Status</Table.Th>
                  </Table.Tr>
                </Table.Thead>
                <Table.Tbody>
                  {outreach.map((o) => (
                    <Table.Tr key={o.id}>
                      <Table.Td fw={600}>{o.to}</Table.Td>
                      <Table.Td>{o.company}</Table.Td>
                      <Table.Td>
                        <Group gap={6}>
                          {o.channel === "LinkedIn" ? <IconBrandLinkedin size={16} /> : <IconMail size={16} />}
                          {o.channel}
                        </Group>
                      </Table.Td>
                      <Table.Td>{o.template}</Table.Td>
                      <Table.Td c="dimmed">{o.sent}</Table.Td>
                      <Table.Td>
                        <Badge color={statusColor[o.status]}>{o.status}</Badge>
                      </Table.Td>
                    </Table.Tr>
                  ))}
                </Table.Tbody>
              </Table>
            </Table.ScrollContainer>
          </Card>
          <Card>
            <Title order={5} mb="sm">
              Approved templates
            </Title>
            <SimpleGrid cols={{ base: 1, md: 3 }}>
              {["Hiring manager intro", "Executive intro", "Talent partner intro"].map((t) => (
                <Paper key={t} withBorder p="md">
                  <Group justify="space-between" mb={6}>
                    <Text fw={600} size="sm">
                      {t}
                    </Text>
                    <Badge color="green" size="sm">
                      Approved
                    </Badge>
                  </Group>
                  <Text size="xs" c="dimmed" lineClamp={3}>
                    Hi [Name], I lead operations for a multi-site distribution business and have followed [Company]&apos;s
                    expansion into new markets. I&apos;d value 15 minutes to share how I scaled…
                  </Text>
                </Paper>
              ))}
            </SimpleGrid>
          </Card>
        </Tabs.Panel>

        <Tabs.Panel value="network">
          <Alert icon={<IconShieldCheck size={18} />} color="brand" variant="light" mb="lg">
            We share a redacted profile with a partner agency only after you approve that introduction. Your current employer
            is never included.
          </Alert>
          <SimpleGrid cols={{ base: 1, md: 3 }}>
            {partnerIntros.map((p) => (
              <Card key={p.id}>
                <Text fw={700}>{p.agency}</Text>
                <Text size="sm" c="dimmed">
                  {p.focus}
                </Text>
                <Stack gap={4} mt="md">
                  <Text size="sm">
                    <b>Introduced:</b> {consent[p.id] ? (p.introduced === "—" ? "Pending" : p.introduced) : "—"}
                  </Text>
                  <Text size="sm">
                    <b>Outcome:</b> {consent[p.id] ? (p.consent ? p.outcome : "Introduction requested") : p.outcome}
                  </Text>
                </Stack>
                <Switch
                  mt="md"
                  label="Consent to share my profile"
                  checked={consent[p.id]}
                  onChange={(e) => {
                    const v = e.currentTarget.checked;
                    setConsent((c) => ({ ...c, [p.id]: v }));
                    notifications.show({ title: v ? "Consent given" : "Consent withdrawn", message: p.agency, color: v ? "green" : "gray" });
                  }}
                />
              </Card>
            ))}
          </SimpleGrid>
        </Tabs.Panel>
      </Tabs>

      <Modal opened={addOpen} onClose={add.close} title={<Text fw={700}>Add a target company</Text>} centered>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const f = new FormData(e.currentTarget);
            setCompanies((c) => [
              ...c,
              {
                id: `tc${Date.now()}`,
                name: String(f.get("name")),
                industry: String(f.get("industry") || "—"),
                priority: (f.get("priority") as TargetCompany["priority"]) || "Medium",
                contacts: 0,
                status: "Researching",
                addedBy: "You",
              },
            ]);
            add.close();
          }}
        >
          <Stack>
            <TextInput name="name" label="Company name" required />
            <TextInput name="industry" label="Industry" />
            <Select name="priority" label="Priority" data={["High", "Medium", "Low"]} defaultValue="Medium" />
            <Button type="submit">Add company</Button>
          </Stack>
        </form>
      </Modal>
    </>
  );
}
