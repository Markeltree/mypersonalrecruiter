"use client";

import { useState } from "react";
import {
  Alert,
  Avatar,
  Badge,
  Button,
  Card,
  Grid,
  Group,
  Paper,
  SegmentedControl,
  Stack,
  Text,
  Textarea,
  Title,
  Rating,
  Modal,
  Tooltip,
} from "@mantine/core";
import { Calendar } from "@mantine/dates";
import { notifications } from "@mantine/notifications";
import {
  IconBell,
  IconBuilding,
  IconCalendarPlus,
  IconClock,
  IconMail,
  IconMapPin,
  IconPhone,
  IconPlus,
  IconVideo,
  IconBulb,
} from "@tabler/icons-react";
import dayjs from "dayjs";
import { PageHeader } from "@/components/ui";
import { ClientOnly } from "@/components/ClientOnly";
import { interviews, type Interview } from "@/lib/mock";

const formatIcon = { Video: IconVideo, Phone: IconPhone, Onsite: IconMapPin };

export default function InterviewsPage() {
  const [tab, setTab] = useState("Upcoming");
  const [feedbackFor, setFeedbackFor] = useState<Interview | null>(null);
  const list = interviews.filter((i) => i.status === tab);
  const dates = interviews.map((i) => i.date);

  return (
    <>
      <PageHeader
        title="Interviews"
        description="Interviews appear here automatically when your recruiter logs an invitation. Prep notes from your recruiter and coach are attached to each one."
        actions={
          <>
            <Button variant="default" leftSection={<IconCalendarPlus size={16} />}>
              Sync calendar
            </Button>
            <Button leftSection={<IconPlus size={16} />}>Add interview</Button>
          </>
        }
      />
      <Grid gap="lg">
        <Grid.Col span={{ base: 12, lg: 8 }}>
          <SegmentedControl value={tab} onChange={setTab} data={["Upcoming", "Completed"]} mb="md" />
          <Stack gap="lg">
            {list.map((i) => {
              const Icon = formatIcon[i.format];
              const daysAway = dayjs(i.date).diff(dayjs("2026-12-08"), "day");
              return (
                <Card key={i.id}>
                  <Group justify="space-between" align="flex-start">
                    <Group align="flex-start" wrap="nowrap">
                      <Paper withBorder radius="md" w={64} py={6} ta="center">
                        <Text size="xs" tt="uppercase" c="dimmed" fw={700}>
                          {dayjs(i.date).format("MMM")}
                        </Text>
                        <Text fz={24} fw={700} lh={1}>
                          {dayjs(i.date).format("D")}
                        </Text>
                        <Text size="10px" c="dimmed">
                          {dayjs(i.date).format("ddd")}
                        </Text>
                      </Paper>
                      <div>
                        <Group gap={6}>
                          <IconBuilding size={16} />
                          <Text fw={700} size="lg">
                            {i.company}
                          </Text>
                        </Group>
                        <Text size="sm" c="dimmed">
                          {i.title} · {i.round}
                        </Text>
                        <Group gap="md" mt="xs">
                          <Group gap={4}>
                            <IconClock size={14} />
                            <Text size="sm">
                              {i.time} {i.timezone}
                            </Text>
                          </Group>
                          <Group gap={4}>
                            <Icon size={14} />
                            <Text size="sm">{i.format}</Text>
                          </Group>
                        </Group>
                      </div>
                    </Group>
                    {i.status === "Upcoming" ? (
                      <Badge color={daysAway <= 2 ? "orange" : "blue"} size="lg">
                        {daysAway === 1 ? "Tomorrow" : `In ${daysAway} days`}
                      </Badge>
                    ) : (
                      <Badge color="green" size="lg">
                        Completed
                      </Badge>
                    )}
                  </Group>

                  <Group mt="md" gap="xs">
                    <Text size="sm" fw={500}>
                      Interviewers:
                    </Text>
                    <Avatar.Group>
                      {i.interviewers.map((p) => (
                        <Tooltip key={p} label={p}>
                          <Avatar size="sm" radius="xl" color="gray">
                            {p
                              .split(" ")
                              .slice(0, 2)
                              .map((s) => s[0])
                              .join("")}
                          </Avatar>
                        </Tooltip>
                      ))}
                    </Avatar.Group>
                    <Text size="xs" c="dimmed">
                      {i.interviewers.join(", ")}
                    </Text>
                  </Group>

                  <Alert mt="md" variant="light" color="grape" icon={<IconBulb size={16} />} title="Prep notes from Marcus & Sarah">
                    {i.prepNotes}
                  </Alert>

                  <Group mt="md" justify="flex-end">
                    {i.status === "Upcoming" ? (
                      <>
                        <Button variant="default" size="sm" leftSection={<IconBell size={14} />}>
                          Reminders: 24h & 1h
                        </Button>
                        <Button variant="light" size="sm">
                          Company brief
                        </Button>
                        <Button size="sm">Book mock interview</Button>
                      </>
                    ) : (
                      <>
                        <Button variant="default" size="sm" leftSection={<IconMail size={14} />}>
                          Thank-you letter
                        </Button>
                        <Button size="sm" onClick={() => setFeedbackFor(i)}>
                          Add feedback
                        </Button>
                      </>
                    )}
                  </Group>
                </Card>
              );
            })}
          </Stack>
        </Grid.Col>
        <Grid.Col span={{ base: 12, lg: 4 }}>
          <Card>
            <Title order={5} mb="sm">
              Calendar
            </Title>
            <Group justify="center">
              <ClientOnly fallback={<div style={{ height: 300 }} />}>
                <Calendar
                  defaultDate="2026-12-01"
                  getDayProps={(date) => ({
                    selected: dates.includes(dayjs(date).format("YYYY-MM-DD")),
                  })}
                />
              </ClientOnly>
            </Group>
            <Text size="xs" c="dimmed" mt="sm" ta="center">
              Times shown in your time zone (ET). Synced with Google Calendar.
            </Text>
          </Card>
        </Grid.Col>
      </Grid>

      <Modal opened={!!feedbackFor} onClose={() => setFeedbackFor(null)} title={<Text fw={700}>How did it go?</Text>} centered>
        <Stack>
          <Text size="sm" c="dimmed">
            {feedbackFor?.company} · {feedbackFor?.round}
          </Text>
          <div>
            <Text size="sm" fw={500} mb={4}>
              Overall feeling
            </Text>
            <Rating defaultValue={4} size="lg" />
          </div>
          <Textarea label="What went well?" autosize minRows={2} />
          <Textarea label="Questions you found difficult" autosize minRows={2} />
          <Button
            onClick={() => {
              setFeedbackFor(null);
              notifications.show({ title: "Feedback saved", message: "Marcus will use it in your next session.", color: "green" });
            }}
          >
            Save feedback
          </Button>
        </Stack>
      </Modal>
    </>
  );
}
