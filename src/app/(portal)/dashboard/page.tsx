"use client";

import Link from "next/link";
import {
  Anchor,
  Avatar,
  Badge,
  Button,
  Card,
  Group,
  Paper,
  RingProgress,
  SimpleGrid,
  Stack,
  Text,
  ThemeIcon,
  Timeline,
  Title,
  Grid,
  ActionIcon,
  Tooltip,
} from "@mantine/core";
import { AreaChart } from "@mantine/charts";
import {
  IconArrowRight,
  IconBriefcase,
  IconCalendarEvent,
  IconFileText,
  IconMessageCircle,
  IconPresentation,
  IconSend,
  IconShieldCheck,
  IconSpeakerphone,
  IconTrophy,
  IconMessages,
  IconCalendarPlus,
} from "@tabler/icons-react";
import dayjs from "dayjs";
import { PageHeader, StatCard } from "@/components/ui";
import { activity, client, funnelWeekly, interviews, stats, team } from "@/lib/mock";

const activityIcon = {
  job: IconBriefcase,
  application: IconSend,
  document: IconFileText,
  interview: IconCalendarEvent,
  outreach: IconSpeakerphone,
  coaching: IconPresentation,
};

const TODAY = dayjs("2026-12-08");

export default function DashboardPage() {
  const daysIn = TODAY.diff(dayjs(client.startDate), "day");
  const totalDays = dayjs(client.guaranteeEnd).diff(dayjs(client.startDate), "day");
  const guaranteePct = Math.round((daysIn / totalDays) * 100);
  const upcoming = interviews.filter((i) => i.status === "Upcoming");

  const nextSteps = [
    { label: `Approve ${stats.pendingApprovals} new jobs`, href: "/jobs", icon: IconBriefcase, color: "brand", cta: "Review" },
    { label: "Review offer from Vantage Robotics (due Dec 15)", href: "/offers", icon: IconTrophy, color: "green", cta: "Open" },
    { label: "Review Cover Letter v2", href: "/documents", icon: IconFileText, color: "orange", cta: "Review" },
    { label: "Mock interview tomorrow, 4:00 PM ET", href: "/coaching", icon: IconPresentation, color: "grape", cta: "Details" },
  ];

  return (
    <>
      <PageHeader
        title={`Good morning, ${client.firstName}`}
        description="Here is what your search team has been doing and what needs your attention today."
        actions={
          <>
            <Button variant="default" leftSection={<IconCalendarPlus size={16} />} component={Link} href="/coaching">
              Book coaching
            </Button>
            <Button leftSection={<IconBriefcase size={16} />} component={Link} href="/jobs">
              Review jobs ({stats.pendingApprovals})
            </Button>
          </>
        }
      />

      <SimpleGrid cols={{ base: 1, xs: 2, lg: 4 }} mb="lg">
        <StatCard label="Awaiting approval" value={stats.pendingApprovals} hint="New batch 35 min ago" icon={IconBriefcase} />
        <StatCard label="Applications sent" value={stats.applicationsSubmitted} hint="+10 this week" icon={IconSend} color="blue" />
        <StatCard label="Responses" value={stats.responses} hint="32% response rate" icon={IconMessageCircle} color="teal" />
        <StatCard label="Interviews scheduled" value={stats.interviewsScheduled} hint={`${stats.offers} offer received`} icon={IconCalendarEvent} color="grape" />
      </SimpleGrid>

      <Grid gap="lg">
        <Grid.Col span={{ base: 12, lg: 8 }}>
          <Stack gap="lg">
            <Card>
              <Group justify="space-between" mb="md">
                <div>
                  <Title order={4}>Next steps</Title>
                  <Text size="sm" c="dimmed">
                    Things only you can do. Your team is waiting on these.
                  </Text>
                </div>
              </Group>
              <Stack gap="xs">
                {nextSteps.map((s) => (
                  <Paper key={s.label} withBorder p="sm" radius="md">
                    <Group justify="space-between" wrap="nowrap">
                      <Group gap="sm" wrap="nowrap">
                        <ThemeIcon variant="light" color={s.color} radius="md" size="lg">
                          <s.icon size={18} />
                        </ThemeIcon>
                        <Text size="sm" fw={500}>
                          {s.label}
                        </Text>
                      </Group>
                      <Button size="xs" variant="light" component={Link} href={s.href} rightSection={<IconArrowRight size={14} />}>
                        {s.cta}
                      </Button>
                    </Group>
                  </Paper>
                ))}
              </Stack>
            </Card>

            <Card>
              <Group justify="space-between" mb="md">
                <div>
                  <Title order={4}>Search momentum</Title>
                  <Text size="sm" c="dimmed">
                    Weekly applications, responses and interviews
                  </Text>
                </div>
                <Anchor component={Link} href="/reports" size="sm">
                  Full report
                </Anchor>
              </Group>
              <AreaChart
                h={240}
                data={funnelWeekly}
                dataKey="week"
                curveType="monotone"
                withGradient
                series={[
                  { name: "applied", label: "Applied", color: "brand.5" },
                  { name: "responses", label: "Responses", color: "teal.5" },
                  { name: "interviews", label: "Interviews", color: "grape.5" },
                ]}
                withLegend
                legendProps={{ verticalAlign: "bottom" }}
              />
            </Card>

            <Card>
              <Title order={4} mb="md">
                Activity on your behalf
              </Title>
              <Timeline bulletSize={30} lineWidth={2}>
                {activity.map((a) => {
                  const Icon = activityIcon[a.kind];
                  return (
                    <Timeline.Item key={a.id} bullet={<Icon size={15} />}>
                      <Text size="sm">
                        <Text span fw={600}>
                          {a.who}
                        </Text>{" "}
                        {a.action}
                      </Text>
                      <Text size="xs" c="dimmed" mt={2}>
                        {a.when}
                      </Text>
                    </Timeline.Item>
                  );
                })}
              </Timeline>
            </Card>
          </Stack>
        </Grid.Col>

        <Grid.Col span={{ base: 12, lg: 4 }}>
          <Stack gap="lg">
            <Card>
              <Group gap="xs" mb="sm">
                <IconShieldCheck size={18} color="var(--mantine-color-accent-7)" />
                <Title order={5}>6-month guarantee</Title>
              </Group>
              <Group wrap="nowrap" gap="lg">
                <RingProgress
                  size={110}
                  thickness={10}
                  roundCaps
                  sections={[{ value: guaranteePct, color: "accent.6" }]}
                  label={
                    <Text ta="center" fw={700} size="lg">
                      {daysIn}
                      <Text span size="xs" c="dimmed" display="block" fw={400}>
                        days in
                      </Text>
                    </Text>
                  }
                />
                <Stack gap={4}>
                  <Text size="sm">
                    Started <b>{dayjs(client.startDate).format("MMM D, YYYY")}</b>
                  </Text>
                  <Text size="sm">
                    Window ends <b>{dayjs(client.guaranteeEnd).format("MMM D, YYYY")}</b>
                  </Text>
                  <Badge color="green" mt={4}>
                    On track · active participation
                  </Badge>
                </Stack>
              </Group>
            </Card>

            <Card>
              <Group justify="space-between" mb="sm">
                <Title order={5}>Upcoming interviews</Title>
                <Anchor component={Link} href="/interviews" size="sm">
                  View all
                </Anchor>
              </Group>
              <Stack gap="sm">
                {upcoming.map((i) => (
                  <Group key={i.id} wrap="nowrap" align="flex-start">
                    <Paper withBorder radius="md" w={52} py={4} ta="center" style={{ flexShrink: 0 }}>
                      <Text size="10px" tt="uppercase" c="dimmed" fw={700}>
                        {dayjs(i.date).format("MMM")}
                      </Text>
                      <Text fw={700} lh={1}>
                        {dayjs(i.date).format("D")}
                      </Text>
                    </Paper>
                    <div>
                      <Text size="sm" fw={600}>
                        {i.company}
                      </Text>
                      <Text size="xs" c="dimmed">
                        {i.round}
                      </Text>
                      <Text size="xs" c="dimmed">
                        {i.time} {i.timezone} · {i.format}
                      </Text>
                    </div>
                  </Group>
                ))}
              </Stack>
            </Card>

            <Card>
              <Title order={5} mb="sm">
                Your search team
              </Title>
              <Stack gap="sm">
                {team.map((m) => (
                  <Group key={m.id} justify="space-between" wrap="nowrap">
                    <Group gap="sm" wrap="nowrap">
                      <Avatar color={m.color} radius="xl">
                        {m.initials}
                      </Avatar>
                      <div>
                        <Text size="sm" fw={600}>
                          {m.name}
                        </Text>
                        <Text size="xs" c="dimmed">
                          {m.role}
                        </Text>
                      </div>
                    </Group>
                    <Tooltip label={`Message ${m.name.split(" ")[0]}`}>
                      <ActionIcon variant="light" component={Link} href="/messages" aria-label={`Message ${m.name}`}>
                        <IconMessages size={16} />
                      </ActionIcon>
                    </Tooltip>
                  </Group>
                ))}
              </Stack>
            </Card>

            <Card bg="brand.9" c="white" withBorder={false}>
              <Text size="xs" tt="uppercase" fw={700} opacity={0.7} style={{ letterSpacing: 0.6 }}>
                Time saved so far
              </Text>
              <Text fz={36} fw={700} lh={1.2}>
                {stats.hoursSaved} hrs
              </Text>
              <Text size="sm" opacity={0.8}>
                Sourcing, applying and outreach your team handled for you.
              </Text>
            </Card>
          </Stack>
        </Grid.Col>
      </Grid>
    </>
  );
}
