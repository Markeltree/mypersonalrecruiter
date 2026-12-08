"use client";

import { useState } from "react";
import {
  Accordion,
  Avatar,
  Badge,
  Button,
  Card,
  Checkbox,
  Grid,
  Group,
  Modal,
  SimpleGrid,
  Stack,
  Text,
  ThemeIcon,
  Title,
  Select,
  Textarea,
} from "@mantine/core";
import { DatePicker } from "@mantine/dates";
import { useDisclosure } from "@mantine/hooks";
import { notifications } from "@mantine/notifications";
import {
  IconBook,
  IconBuildingBank,
  IconCalendarPlus,
  IconCash,
  IconMicrophone,
  IconPresentation,
  IconVideo,
} from "@tabler/icons-react";
import dayjs from "dayjs";
import { PageHeader } from "@/components/ui";
import { coachingSessions } from "@/lib/mock";

const slots = ["9:00 AM", "10:30 AM", "12:00 PM", "2:00 PM", "3:30 PM", "5:00 PM"];

const prepHub = [
  { title: "Question banks", desc: "120 executive questions by competency", icon: IconBook, color: "brand" },
  { title: "Mock interviews", desc: "Practice with your coach on video", icon: IconMicrophone, color: "grape" },
  { title: "Company briefs", desc: "One-page research for each interview", icon: IconBuildingBank, color: "teal" },
  { title: "Presentation templates", desc: "30-60-90 plans and case decks", icon: IconPresentation, color: "orange" },
  { title: "Salary negotiation guide", desc: "Scripts, benchmarks and a worksheet", icon: IconCash, color: "green" },
];

export default function CoachingPage() {
  const [bookOpen, book] = useDisclosure(false);
  const [date, setDate] = useState<string | null>(null);
  const [slot, setSlot] = useState<string | null>(null);
  const upcoming = coachingSessions.filter((s) => s.status === "Scheduled");
  const past = coachingSessions.filter((s) => s.status === "Completed");

  return (
    <>
      <PageHeader
        title="Coaching"
        description="Sessions with Marcus Chen, your certified career coach. Notes and action items are saved after every session."
        actions={
          <Button leftSection={<IconCalendarPlus size={16} />} onClick={book.open}>
            Book a session
          </Button>
        }
      />
      <Grid gap="lg">
        <Grid.Col span={{ base: 12, lg: 7 }}>
          <Card mb="lg">
            <Title order={4} mb="md">
              Upcoming sessions
            </Title>
            <Stack gap="sm">
              {upcoming.map((s) => (
                <Group key={s.id} justify="space-between" p="sm" style={{ border: "1px solid var(--mantine-color-default-border)", borderRadius: 10 }}>
                  <Group gap="sm">
                    <ThemeIcon size="lg" variant="light" color="grape" radius="md">
                      <IconVideo size={18} />
                    </ThemeIcon>
                    <div>
                      <Text fw={600} size="sm">
                        {s.topic}
                      </Text>
                      <Text size="xs" c="dimmed">
                        {dayjs(s.date).format("ddd, MMM D")} · {s.time} · with {s.coach}
                      </Text>
                    </div>
                  </Group>
                  <Group gap="xs">
                    <Button size="xs" variant="default">
                      Reschedule
                    </Button>
                    <Button size="xs">Join</Button>
                  </Group>
                </Group>
              ))}
            </Stack>
          </Card>

          <Card>
            <Title order={4} mb="md">
              Past sessions
            </Title>
            <Accordion variant="separated" radius="md">
              {past.map((s) => (
                <Accordion.Item key={s.id} value={s.id}>
                  <Accordion.Control>
                    <Group justify="space-between" pr="sm">
                      <div>
                        <Text fw={600} size="sm">
                          {s.topic}
                        </Text>
                        <Text size="xs" c="dimmed">
                          {dayjs(s.date).format("MMM D, YYYY")}
                        </Text>
                      </div>
                      <Badge color="green">Completed</Badge>
                    </Group>
                  </Accordion.Control>
                  <Accordion.Panel>
                    <Text size="sm" fw={600} mb="xs">
                      Action items
                    </Text>
                    <Stack gap={6}>
                      {s.actionItems?.map((a, idx) => (
                        <Checkbox key={a} label={a} defaultChecked={idx === 0} />
                      ))}
                    </Stack>
                    <Group mt="md" gap="xs">
                      <Button size="xs" variant="light">
                        Session notes
                      </Button>
                      <Button size="xs" variant="default">
                        Watch recording
                      </Button>
                    </Group>
                  </Accordion.Panel>
                </Accordion.Item>
              ))}
            </Accordion>
          </Card>
        </Grid.Col>

        <Grid.Col span={{ base: 12, lg: 5 }}>
          <Card mb="lg">
            <Group>
              <Avatar size="lg" color="accent" radius="xl">
                MC
              </Avatar>
              <div>
                <Text fw={700}>Marcus Chen</Text>
                <Text size="sm" c="dimmed">
                  Certified Career Coach · ICF PCC
                </Text>
              </div>
            </Group>
            <SimpleGrid cols={3} mt="md">
              <div>
                <Text fz={22} fw={700}>
                  6
                </Text>
                <Text size="xs" c="dimmed">
                  Sessions done
                </Text>
              </div>
              <div>
                <Text fz={22} fw={700}>
                  2
                </Text>
                <Text size="xs" c="dimmed">
                  Booked
                </Text>
              </div>
              <div>
                <Text fz={22} fw={700}>
                  4
                </Text>
                <Text size="xs" c="dimmed">
                  Left this month
                </Text>
              </div>
            </SimpleGrid>
          </Card>
          <Card>
            <Title order={4} mb="md">
              Interview preparation hub
            </Title>
            <Stack gap="sm">
              {prepHub.map((p) => (
                <Group key={p.title} className="hover-lift" p="sm" style={{ border: "1px solid var(--mantine-color-default-border)", borderRadius: 10, cursor: "pointer" }} wrap="nowrap">
                  <ThemeIcon size="lg" variant="light" color={p.color} radius="md">
                    <p.icon size={18} />
                  </ThemeIcon>
                  <div>
                    <Text fw={600} size="sm">
                      {p.title}
                    </Text>
                    <Text size="xs" c="dimmed">
                      {p.desc}
                    </Text>
                  </div>
                </Group>
              ))}
            </Stack>
          </Card>
        </Grid.Col>
      </Grid>

      <Modal opened={bookOpen} onClose={book.close} title={<Text fw={700}>Book a coaching session</Text>} size="lg" centered>
        <Select label="Session type" data={["Interview prep", "Mock interview", "Salary negotiation", "Branding review", "General coaching"]} defaultValue="Interview prep" mb="md" />
        <Group align="flex-start" grow wrap="wrap">
          <DatePicker value={date} onChange={setDate} minDate="2026-12-09" excludeDate={(d) => [0, 6].includes(dayjs(d).day())} />
          <Stack gap="xs" miw={160}>
            <Text size="sm" fw={500}>
              {date ? dayjs(date).format("ddd, MMM D") : "Pick a date"}
            </Text>
            {slots.map((s) => (
              <Button key={s} variant={slot === s ? "filled" : "default"} disabled={!date} onClick={() => setSlot(s)}>
                {s} ET
              </Button>
            ))}
          </Stack>
        </Group>
        <Textarea mt="md" label="What should Marcus prepare?" autosize minRows={2} />
        <Group justify="flex-end" mt="lg">
          <Button
            disabled={!date || !slot}
            onClick={() => {
              book.close();
              notifications.show({
                title: "Session booked",
                message: `${dayjs(date).format("MMM D")} at ${slot} ET. Calendar invite sent.`,
                color: "green",
              });
            }}
          >
            Confirm booking
          </Button>
        </Group>
      </Modal>
    </>
  );
}
