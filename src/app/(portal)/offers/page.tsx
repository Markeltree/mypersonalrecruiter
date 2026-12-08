"use client";

import { useState } from "react";
import {
  Alert,
  Badge,
  Button,
  Card,
  Grid,
  Group,
  NumberInput,
  Paper,
  SimpleGrid,
  Stack,
  Table,
  Text,
  Textarea,
  Title,
  Divider,
} from "@mantine/core";
import { IconAlertTriangle, IconCalendarDue, IconInfoCircle, IconPlus, IconTrophy } from "@tabler/icons-react";
import dayjs from "dayjs";
import { PageHeader, money } from "@/components/ui";
import { offers } from "@/lib/mock";

export default function OffersPage() {
  const offer = offers[0];
  const [target, setTarget] = useState<number | string>(245000);
  const [walkAway, setWalkAway] = useState<number | string>(215000);
  const daysLeft = dayjs(offer.deadline).diff(dayjs("2026-12-08"), "day");

  const compare = [
    { label: "Base salary", current: "$186,000", offer: money(offer.base) },
    { label: "Bonus", current: "15% target", offer: offer.bonus },
    { label: "Equity", current: "None", offer: offer.equity },
    { label: "Location", current: "Onsite, Miami", offer: offer.location },
    { label: "PTO", current: "15 days", offer: "20 days" },
    { label: "Start date", current: "—", offer: dayjs(offer.startDate).format("MMM D, YYYY") },
  ];

  return (
    <>
      <PageHeader
        title="Offers & negotiation"
        description="Log every offer, compare it with your current package and prepare your negotiation with your coach."
        actions={
          <Button variant="default" leftSection={<IconPlus size={16} />}>
            Log an offer
          </Button>
        }
      />

      <Alert color="brand" variant="light" icon={<IconInfoCircle size={18} />} mb="lg">
        My Personal Recruiter coaches you through negotiation. You speak with the employer directly; Marcus prepares the
        numbers, scripts and counter-offer with you.
      </Alert>

      <Grid gap="lg">
        <Grid.Col span={{ base: 12, lg: 7 }}>
          <Card mb="lg">
            <Group justify="space-between" align="flex-start">
              <Group>
                <Paper w={52} h={52} radius="md" bg="green.1" style={{ display: "grid", placeItems: "center" }}>
                  <IconTrophy color="var(--mantine-color-green-7)" />
                </Paper>
                <div>
                  <Title order={3}>{offer.company}</Title>
                  <Text c="dimmed">{offer.title}</Text>
                </div>
              </Group>
              <Stack gap={4} align="flex-end">
                <Badge color="green" size="lg">
                  {offer.status}
                </Badge>
                <Group gap={4}>
                  <IconCalendarDue size={14} color="var(--mantine-color-orange-6)" />
                  <Text size="sm" c="orange.7" fw={600}>
                    Respond in {daysLeft} days
                  </Text>
                </Group>
              </Stack>
            </Group>
            <SimpleGrid cols={{ base: 2, sm: 4 }} mt="lg">
              {[
                ["Base", money(offer.base)],
                ["Bonus", offer.bonus],
                ["Equity", offer.equity],
                ["Start", dayjs(offer.startDate).format("MMM D")],
              ].map(([l, v]) => (
                <Paper key={l} withBorder p="sm">
                  <Text size="xs" c="dimmed" tt="uppercase" fw={600}>
                    {l}
                  </Text>
                  <Text fw={700}>{v}</Text>
                </Paper>
              ))}
            </SimpleGrid>
            <Text size="sm" mt="md">
              <b>Benefits:</b> {offer.benefits}
            </Text>
            <Group mt="lg" justify="flex-end">
              <Button variant="default">Decline</Button>
              <Button variant="light">I&apos;m negotiating</Button>
              <Button color="green">Mark as accepted</Button>
            </Group>
          </Card>

          <Card p={0}>
            <Title order={4} p="lg" pb="sm">
              Compare with your current package
            </Title>
            <Table verticalSpacing="sm" horizontalSpacing="lg">
              <Table.Thead>
                <Table.Tr>
                  <Table.Th />
                  <Table.Th>Current role</Table.Th>
                  <Table.Th>{offer.company}</Table.Th>
                </Table.Tr>
              </Table.Thead>
              <Table.Tbody>
                {compare.map((r) => (
                  <Table.Tr key={r.label}>
                    <Table.Td fw={600}>{r.label}</Table.Td>
                    <Table.Td c="dimmed">{r.current}</Table.Td>
                    <Table.Td fw={500}>{r.offer}</Table.Td>
                  </Table.Tr>
                ))}
              </Table.Tbody>
            </Table>
          </Card>
        </Grid.Col>

        <Grid.Col span={{ base: 12, lg: 5 }}>
          <Card>
            <Title order={4}>Negotiation worksheet</Title>
            <Text size="sm" c="dimmed" mb="md">
              Fill this in before your session with Marcus on Dec 12.
            </Text>
            <Stack>
              <NumberInput label="Target base" value={target} onChange={setTarget} prefix="$" thousandSeparator step={5000} />
              <NumberInput label="Walk-away base" value={walkAway} onChange={setWalkAway} prefix="$" thousandSeparator step={5000} />
              <Paper withBorder p="sm">
                <Group justify="space-between">
                  <Text size="sm">Gap to target</Text>
                  <Text fw={700} c="brand">
                    {money(Number(target) - offer.base)} ({Math.round(((Number(target) - offer.base) / offer.base) * 100)}%)
                  </Text>
                </Group>
              </Paper>
              {Number(walkAway) > offer.base && (
                <Alert color="orange" icon={<IconAlertTriangle size={16} />}>
                  Your walk-away is above the current offer. Discuss priorities with your coach.
                </Alert>
              )}
              <Textarea label="Other levers" placeholder="Sign-on bonus, extra equity, title, remote flexibility…" autosize minRows={2} defaultValue="Sign-on bonus to offset forfeited Q1 bonus; review at 6 months" />
              <Textarea label="Your priorities, in order" autosize minRows={2} defaultValue="1. Base  2. Equity  3. Start date after Jan 15" />
              <Divider />
              <Button>Share with Marcus</Button>
            </Stack>
          </Card>
        </Grid.Col>
      </Grid>
    </>
  );
}
