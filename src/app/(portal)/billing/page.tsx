"use client";

import {
  Badge,
  Button,
  Card,
  Grid,
  Group,
  List,
  Paper,
  Progress,
  SimpleGrid,
  Stack,
  Table,
  Text,
  TextInput,
  ThemeIcon,
  Title,
  ActionIcon,
} from "@mantine/core";
import { modals } from "@mantine/modals";
import { IconCheck, IconCreditCard, IconDownload, IconRocket, IconShieldCheck } from "@tabler/icons-react";
import dayjs from "dayjs";
import { PageHeader, money } from "@/components/ui";
import { client, invoices, plans } from "@/lib/mock";

export default function BillingPage() {
  const daysIn = dayjs("2026-12-08").diff(dayjs(client.startDate), "day");
  const total = dayjs(client.guaranteeEnd).diff(dayjs(client.startDate), "day");

  return (
    <>
      <PageHeader title="Plan & billing" description="Manage your subscription, payment method, invoices and guarantee." />

      <Grid gap="lg" mb="lg">
        <Grid.Col span={{ base: 12, md: 6 }}>
          <Card h="100%">
            <Group justify="space-between">
              <div>
                <Text size="xs" c="dimmed" tt="uppercase" fw={600}>
                  Current plan
                </Text>
                <Title order={3}>{client.plan}</Title>
              </div>
              <Badge color="green" size="lg">
                Active
              </Badge>
            </Group>
            <Text fz={32} fw={700} mt="sm">
              {money(client.planPrice)}
              <Text span c="dimmed" size="sm" fw={400}>
                {" "}
                / month
              </Text>
            </Text>
            <Text size="sm" c="dimmed">
              Next charge Dec 12, 2026
            </Text>
            <Group mt="lg">
              <Button
                variant="default"
                onClick={() =>
                  modals.openConfirmModal({
                    title: "Pause your subscription?",
                    children: (
                      <Text size="sm">
                        Your team stops applying and your guarantee clock pauses. You can resume any time.
                      </Text>
                    ),
                    labels: { confirm: "Pause plan", cancel: "Keep active" },
                  })
                }
              >
                Pause
              </Button>
              <Button
                variant="subtle"
                color="red"
                onClick={() =>
                  modals.openConfirmModal({
                    title: "Cancel subscription",
                    children: <Text size="sm">Cancelling ends your 6-month guarantee. Talk to Priya first?</Text>,
                    labels: { confirm: "Cancel plan", cancel: "Go back" },
                    confirmProps: { color: "red" },
                  })
                }
              >
                Cancel plan
              </Button>
            </Group>
          </Card>
        </Grid.Col>
        <Grid.Col span={{ base: 12, md: 6 }}>
          <Card h="100%">
            <Group gap="xs" mb="xs">
              <IconShieldCheck size={20} color="var(--mantine-color-accent-7)" />
              <Title order={4}>6-month offer guarantee</Title>
            </Group>
            <Text size="sm" c="dimmed" mb="md">
              If you don&apos;t receive a written offer within six months of active participation, services continue at no
              extra charge until you do.
            </Text>
            <Group justify="space-between" mb={6}>
              <Text size="sm">
                Day {daysIn} of {total}
              </Text>
              <Text size="sm" fw={600}>
                Ends {dayjs(client.guaranteeEnd).format("MMM D, YYYY")}
              </Text>
            </Group>
            <Progress value={(daysIn / total) * 100} color="accent" size="lg" radius="xl" />
            <SimpleGrid cols={3} mt="md">
              {[
                ["Logins", "Weekly ✓"],
                ["Approvals", "< 3 days ✓"],
                ["Coaching", "On schedule ✓"],
              ].map(([k, v]) => (
                <Paper key={k} withBorder p="xs" ta="center">
                  <Text size="xs" c="dimmed">
                    {k}
                  </Text>
                  <Text size="xs" fw={600} c="green.7">
                    {v}
                  </Text>
                </Paper>
              ))}
            </SimpleGrid>
          </Card>
        </Grid.Col>
      </Grid>

      <Title order={4} mb="md">
        Change plan
      </Title>
      <SimpleGrid cols={{ base: 1, md: 3 }} mb="lg">
        {plans.map((p) => {
          const current = p.name === client.plan;
          return (
            <Card key={p.name} style={current ? { borderColor: "var(--mantine-color-brand-6)", borderWidth: 2 } : undefined}>
              <Group justify="space-between">
                <Title order={4}>{p.name}</Title>
                {current ? <Badge>Current</Badge> : p.name === "Standard" ? <Badge color="accent">Popular</Badge> : null}
              </Group>
              <Text size="sm" c="dimmed">
                {p.tagline}
              </Text>
              <Text fz={28} fw={700} my="sm">
                {money(p.price)}
                <Text span size="sm" c="dimmed" fw={400}>
                  /mo
                </Text>
              </Text>
              <List
                spacing={6}
                size="sm"
                icon={
                  <ThemeIcon size={18} radius="xl" color="green" variant="light">
                    <IconCheck size={12} />
                  </ThemeIcon>
                }
              >
                {p.features.map((f) => (
                  <List.Item key={f}>{f}</List.Item>
                ))}
              </List>
              <Button fullWidth mt="lg" variant={current ? "default" : p.price > client.planPrice ? "filled" : "light"} disabled={current}>
                {current ? "Your plan" : p.price > client.planPrice ? "Upgrade" : "Downgrade"}
              </Button>
            </Card>
          );
        })}
      </SimpleGrid>

      <Card mb="lg" bg="light-dark(var(--mantine-color-brand-0), var(--mantine-color-dark-6))">
        <Group justify="space-between">
          <Group>
            <ThemeIcon size={44} radius="md">
              <IconRocket size={22} />
            </ThemeIcon>
            <div>
              <Text fw={700}>Career Boost — $549 one-time</Text>
              <Text size="sm" c="dimmed">
                Resume, cover letter, thank-you letter, LinkedIn content, video series and 1 hour of coaching.
              </Text>
            </div>
          </Group>
          <Button variant="white">Add to my plan</Button>
        </Group>
      </Card>

      <Grid gap="lg">
        <Grid.Col span={{ base: 12, md: 5 }}>
          <Card h="100%">
            <Title order={5} mb="md">
              Payment method
            </Title>
            <Paper withBorder p="md">
              <Group justify="space-between">
                <Group>
                  <IconCreditCard />
                  <div>
                    <Text size="sm" fw={600}>
                      Visa ending 4242
                    </Text>
                    <Text size="xs" c="dimmed">
                      Expires 08/28
                    </Text>
                  </div>
                </Group>
                <Button size="xs" variant="default">
                  Update
                </Button>
              </Group>
            </Paper>
            <Group mt="md" align="flex-end">
              <TextInput label="Promo or affiliate code" placeholder="e.g. FRIEND10" style={{ flex: 1 }} />
              <Button variant="light">Apply</Button>
            </Group>
          </Card>
        </Grid.Col>
        <Grid.Col span={{ base: 12, md: 7 }}>
          <Card p={0} h="100%">
            <Title order={5} p="lg" pb="xs">
              Invoices
            </Title>
            <Table verticalSpacing="sm" horizontalSpacing="lg">
              <Table.Tbody>
                {invoices.map((i) => (
                  <Table.Tr key={i.id}>
                    <Table.Td fw={600}>{i.id}</Table.Td>
                    <Table.Td c="dimmed">{i.date}</Table.Td>
                    <Table.Td>{money(i.amount)}</Table.Td>
                    <Table.Td>
                      <Badge color={i.status === "Paid" ? "green" : "gray"}>{i.status}</Badge>
                    </Table.Td>
                    <Table.Td>
                      {i.status === "Paid" && (
                        <ActionIcon variant="subtle" color="gray" aria-label="Download invoice">
                          <IconDownload size={16} />
                        </ActionIcon>
                      )}
                    </Table.Td>
                  </Table.Tr>
                ))}
              </Table.Tbody>
            </Table>
          </Card>
        </Grid.Col>
      </Grid>
      <Stack />
    </>
  );
}
