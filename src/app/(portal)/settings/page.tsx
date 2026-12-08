"use client";

import {
  Badge,
  Button,
  Card,
  Group,
  PasswordInput,
  SimpleGrid,
  Stack,
  Switch,
  Table,
  Tabs,
  TagsInput,
  Text,
  TextInput,
  Title,
  Divider,
  Radio,
} from "@mantine/core";
import { modals } from "@mantine/modals";
import { notifications } from "@mantine/notifications";
import { IconBell, IconBrandGoogle, IconBrandLinkedin, IconCalendar, IconLock, IconShieldLock, IconUser } from "@tabler/icons-react";
import { PageHeader } from "@/components/ui";
import { client } from "@/lib/mock";

const consentLog = [
  { date: "Dec 7, 2026", action: "Approved introduction to Harbor Talent Group", by: "You" },
  { date: "Nov 18, 2026", action: "Approved introduction to Executive Search Partners", by: "You" },
  { date: "Oct 14, 2026", action: "Consent to apply to approved jobs", by: "You" },
  { date: "Oct 14, 2026", action: "Consent to outreach with approved templates", by: "You" },
];

const notif = [
  { label: "New jobs awaiting approval", inApp: true, email: true, sms: false },
  { label: "New message from my team", inApp: true, email: true, sms: true },
  { label: "Interview scheduled or changed", inApp: true, email: true, sms: true },
  { label: "Document ready for review", inApp: true, email: true, sms: false },
  { label: "Weekly digest", inApp: false, email: true, sms: false },
];

const save = () => notifications.show({ title: "Saved", message: "Your settings were updated.", color: "green" });

export default function SettingsPage() {
  return (
    <>
      <PageHeader title="Settings & privacy" description="Profile, confidentiality, notifications and security." />
      <Tabs defaultValue="privacy" orientation="horizontal">
        <Tabs.List mb="lg">
          <Tabs.Tab value="profile" leftSection={<IconUser size={16} />}>
            Profile
          </Tabs.Tab>
          <Tabs.Tab value="privacy" leftSection={<IconShieldLock size={16} />}>
            Confidentiality
          </Tabs.Tab>
          <Tabs.Tab value="notifications" leftSection={<IconBell size={16} />}>
            Notifications
          </Tabs.Tab>
          <Tabs.Tab value="security" leftSection={<IconLock size={16} />}>
            Security & data
          </Tabs.Tab>
        </Tabs.List>

        <Tabs.Panel value="profile">
          <Card maw={760}>
            <SimpleGrid cols={{ base: 1, sm: 2 }}>
              <TextInput label="Full name" defaultValue={client.name} />
              <TextInput label="Email" defaultValue={client.email} />
              <TextInput label="Phone" defaultValue="+1 (305) 555-0148" />
              <TextInput label="Location" defaultValue={client.location} />
            </SimpleGrid>
            <Group justify="flex-end" mt="lg">
              <Button onClick={save}>Save profile</Button>
            </Group>
          </Card>
        </Tabs.Panel>

        <Tabs.Panel value="privacy">
          <Stack maw={860}>
            <Card>
              <Title order={4}>Never contact</Title>
              <Text size="sm" c="dimmed" mb="md">
                Your team will never apply to, message or share your profile with these companies.
              </Text>
              <TagsInput defaultValue={["Coastline Distribution (current employer)", "Coastline Holdings", "Gulfstream 3PL"]} />
            </Card>
            <Card>
              <Title order={4} mb="md">
                Profile visibility
              </Title>
              <Radio.Group defaultValue="redacted">
                <Stack gap="sm">
                  <Radio value="team" label="Only my MPR team" description="No profile sharing outside My Personal Recruiter" />
                  <Radio value="redacted" label="Redacted profile to approved partner agencies" description="Name and current employer hidden until you approve" />
                  <Radio value="full" label="Full profile to approved partner agencies" />
                </Stack>
              </Radio.Group>
            </Card>
            <Card p={0}>
              <Title order={4} p="lg" pb="xs">
                Consent log
              </Title>
              <Table verticalSpacing="sm" horizontalSpacing="lg">
                <Table.Tbody>
                  {consentLog.map((c) => (
                    <Table.Tr key={c.date + c.action}>
                      <Table.Td c="dimmed" w={140}>
                        {c.date}
                      </Table.Td>
                      <Table.Td>{c.action}</Table.Td>
                      <Table.Td>
                        <Badge variant="outline" color="gray">
                          {c.by}
                        </Badge>
                      </Table.Td>
                    </Table.Tr>
                  ))}
                </Table.Tbody>
              </Table>
            </Card>
          </Stack>
        </Tabs.Panel>

        <Tabs.Panel value="notifications">
          <Card p={0} maw={860}>
            <Table verticalSpacing="md" horizontalSpacing="lg">
              <Table.Thead>
                <Table.Tr>
                  <Table.Th>Notify me about</Table.Th>
                  <Table.Th>In-app</Table.Th>
                  <Table.Th>Email</Table.Th>
                  <Table.Th>SMS</Table.Th>
                </Table.Tr>
              </Table.Thead>
              <Table.Tbody>
                {notif.map((n) => (
                  <Table.Tr key={n.label}>
                    <Table.Td>{n.label}</Table.Td>
                    <Table.Td>
                      <Switch defaultChecked={n.inApp} aria-label={`${n.label} in-app`} />
                    </Table.Td>
                    <Table.Td>
                      <Switch defaultChecked={n.email} aria-label={`${n.label} email`} />
                    </Table.Td>
                    <Table.Td>
                      <Switch defaultChecked={n.sms} aria-label={`${n.label} SMS`} />
                    </Table.Td>
                  </Table.Tr>
                ))}
              </Table.Tbody>
            </Table>
          </Card>
        </Tabs.Panel>

        <Tabs.Panel value="security">
          <Stack maw={760}>
            <Card>
              <Group justify="space-between">
                <div>
                  <Title order={5}>Two-factor authentication</Title>
                  <Text size="sm" c="dimmed">
                    Authenticator app is enabled.
                  </Text>
                </div>
                <Badge color="green">On</Badge>
              </Group>
              <Divider my="md" />
              <Title order={5} mb="sm">
                Change password
              </Title>
              <SimpleGrid cols={{ base: 1, sm: 2 }}>
                <PasswordInput label="Current password" />
                <PasswordInput label="New password" />
              </SimpleGrid>
              <Group justify="flex-end" mt="md">
                <Button onClick={save}>Update password</Button>
              </Group>
            </Card>
            <Card>
              <Title order={5} mb="sm">
                Connected accounts
              </Title>
              <Stack gap="sm">
                {[
                  { name: "Google Calendar", icon: IconCalendar, on: true },
                  { name: "Google sign-in", icon: IconBrandGoogle, on: true },
                  { name: "LinkedIn", icon: IconBrandLinkedin, on: false },
                ].map((a) => (
                  <Group key={a.name} justify="space-between">
                    <Group gap="sm">
                      <a.icon size={20} />
                      <Text size="sm">{a.name}</Text>
                    </Group>
                    <Button size="xs" variant={a.on ? "default" : "light"}>
                      {a.on ? "Disconnect" : "Connect"}
                    </Button>
                  </Group>
                ))}
              </Stack>
            </Card>
            <Card>
              <Title order={5} mb="sm">
                Your data
              </Title>
              <Group>
                <Button variant="default">Export my data</Button>
                <Button
                  variant="subtle"
                  color="red"
                  onClick={() =>
                    modals.openConfirmModal({
                      title: "Request account deletion",
                      children: <Text size="sm">We will delete your data within 30 days, as required by GDPR and CCPA.</Text>,
                      labels: { confirm: "Request deletion", cancel: "Cancel" },
                      confirmProps: { color: "red" },
                    })
                  }
                >
                  Request account deletion
                </Button>
              </Group>
            </Card>
          </Stack>
        </Tabs.Panel>
      </Tabs>
    </>
  );
}
