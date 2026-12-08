"use client";

import { Badge, Card, Grid, Group, Paper, Progress, SimpleGrid, Stack, Table, Text, Title, Button } from "@mantine/core";
import { BarChart, DonutChart, FunnelChart } from "@mantine/charts";
import { IconClockHour4, IconDownload, IconSend, IconTrendingUp, IconCalendarEvent } from "@tabler/icons-react";
import { PageHeader, StatCard } from "@/components/ui";
import { funnelWeekly, stats } from "@/lib/mock";

const funnel = [
  { name: "Jobs approved", value: 128, color: "brand.3" },
  { name: "Applied", value: 95, color: "brand.5" },
  { name: "Responses", value: 30, color: "teal.5" },
  { name: "Interviews", value: 11, color: "grape.5" },
  { name: "Offers", value: 1, color: "green.6" },
];

const sources = [
  { name: "LinkedIn", value: 38, color: "brand.6" },
  { name: "Indeed", value: 21, color: "cyan.6" },
  { name: "Outreach", value: 17, color: "grape.6" },
  { name: "Network", value: 11, color: "teal.6" },
  { name: "Other", value: 8, color: "gray.5" },
];

const market = [
  { role: "VP Operations", openings: 1240, median: "$218K", trend: "+6%" },
  { role: "COO", openings: 410, median: "$265K", trend: "+2%" },
  { role: "Head of Operations", openings: 980, median: "$196K", trend: "+9%" },
  { role: "SVP Supply Chain", openings: 230, median: "$242K", trend: "−3%" },
];

export default function ReportsPage() {
  return (
    <>
      <PageHeader
        title="Reports & insights"
        description="How your search is converting week by week, and where the market is for your target roles."
        actions={
          <Button variant="default" leftSection={<IconDownload size={16} />}>
            Export PDF
          </Button>
        }
      />
      <SimpleGrid cols={{ base: 1, xs: 2, lg: 4 }} mb="lg">
        <StatCard label="Applications" value={stats.applicationsSubmitted} hint="Since Oct 12" icon={IconSend} />
        <StatCard label="Response rate" value="32%" hint="Industry avg. 8–12%" icon={IconTrendingUp} color="teal" />
        <StatCard label="Interview rate" value="11.6%" hint="11 of 95 applications" icon={IconCalendarEvent} color="grape" />
        <StatCard label="Hours saved" value={stats.hoursSaved} hint="On track for 90+ in 3 months" icon={IconClockHour4} color="orange" />
      </SimpleGrid>

      <Grid gap="lg">
        <Grid.Col span={{ base: 12, lg: 7 }}>
          <Card h="100%">
            <Title order={4} mb="md">
              Weekly activity
            </Title>
            <BarChart
              h={300}
              data={funnelWeekly}
              dataKey="week"
              withLegend
              legendProps={{ verticalAlign: "bottom" }}
              series={[
                { name: "applied", label: "Applied", color: "brand.5" },
                { name: "responses", label: "Responses", color: "teal.5" },
                { name: "interviews", label: "Interviews", color: "grape.5" },
              ]}
            />
          </Card>
        </Grid.Col>
        <Grid.Col span={{ base: 12, lg: 5 }}>
          <Card h="100%">
            <Title order={4} mb="md">
              Conversion funnel
            </Title>
            <Group justify="center">
              <FunnelChart data={funnel} size={260} withLabels labelsPosition="right" />
            </Group>
          </Card>
        </Grid.Col>
        <Grid.Col span={{ base: 12, md: 5 }}>
          <Card h="100%">
            <Title order={4} mb="md">
              Where applications came from
            </Title>
            <Group justify="center" mb="md">
              <DonutChart data={sources} size={180} thickness={26} withTooltip chartLabel="95 apps" />
            </Group>
            <Stack gap={6}>
              {sources.map((s) => (
                <Group key={s.name} justify="space-between">
                  <Text size="sm">{s.name}</Text>
                  <Text size="sm" fw={600}>
                    {s.value}
                  </Text>
                </Group>
              ))}
            </Stack>
          </Card>
        </Grid.Col>
        <Grid.Col span={{ base: 12, md: 7 }}>
          <Card h="100%">
            <Title order={4} mb="md">
              Market insights for your target roles
            </Title>
            <Table verticalSpacing="sm">
              <Table.Thead>
                <Table.Tr>
                  <Table.Th>Role</Table.Th>
                  <Table.Th>Open roles (US)</Table.Th>
                  <Table.Th>Median base</Table.Th>
                  <Table.Th>30-day trend</Table.Th>
                </Table.Tr>
              </Table.Thead>
              <Table.Tbody>
                {market.map((m) => (
                  <Table.Tr key={m.role}>
                    <Table.Td fw={600}>{m.role}</Table.Td>
                    <Table.Td>{m.openings.toLocaleString()}</Table.Td>
                    <Table.Td>{m.median}</Table.Td>
                    <Table.Td>
                      <Badge color={m.trend.startsWith("+") ? "green" : "red"}>{m.trend}</Badge>
                    </Table.Td>
                  </Table.Tr>
                ))}
              </Table.Tbody>
            </Table>
            <Paper withBorder p="md" mt="md">
              <Group justify="space-between" mb={6}>
                <Text size="sm" fw={600}>
                  Your salary target vs. market
                </Text>
                <Text size="sm">$200K–$260K</Text>
              </Group>
              <Progress.Root size="xl">
                <Progress.Section value={35} color="gray.3" />
                <Progress.Section value={40} color="accent.6">
                  <Progress.Label>Your range</Progress.Label>
                </Progress.Section>
                <Progress.Section value={25} color="gray.3" />
              </Progress.Root>
            </Paper>
          </Card>
        </Grid.Col>
      </Grid>
    </>
  );
}
