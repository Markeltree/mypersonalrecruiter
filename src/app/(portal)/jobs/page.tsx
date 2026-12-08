"use client";

import { useMemo, useState } from "react";
import {
  Alert,
  Badge,
  Button,
  Card,
  Checkbox,
  Group,
  Modal,
  MultiSelect,
  Radio,
  SegmentedControl,
  Select,
  SimpleGrid,
  Stack,
  Switch,
  Text,
  Textarea,
  ThemeIcon,
  Title,
  Tooltip,
  ActionIcon,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { notifications } from "@mantine/notifications";
import {
  IconBookmark,
  IconBuilding,
  IconCheck,
  IconClockHour4,
  IconCurrencyDollar,
  IconInfoCircle,
  IconMapPin,
  IconMessageQuestion,
  IconSparkles,
  IconX,
  IconChecks,
} from "@tabler/icons-react";
import { MatchBadge, PageHeader } from "@/components/ui";
import { pendingJobs, type Job } from "@/lib/mock";

type Decision = "approved" | "rejected" | "saved";

const rejectReasons = [
  "Salary below my range",
  "Title / level not right",
  "Industry not a fit",
  "Location or work mode",
  "Company not a fit",
  "Already applied myself",
  "Other",
];

export default function JobsPage() {
  const [decisions, setDecisions] = useState<Record<string, Decision>>({});
  const [selected, setSelected] = useState<string[]>([]);
  const [view, setView] = useState("pending");
  const [workMode, setWorkMode] = useState<string[]>([]);
  const [sort, setSort] = useState<string | null>("match");
  const [rejectJob, setRejectJob] = useState<Job | null>(null);
  const [reason, setReason] = useState<string>(rejectReasons[0]);
  const [askJob, setAskJob] = useState<Job | null>(null);
  const [autoOpen, auto] = useDisclosure(false);
  const [autoEnabled, setAutoEnabled] = useState(false);

  const jobs = useMemo(() => {
    let list = pendingJobs.filter((j) => {
      const d = decisions[j.id];
      if (view === "pending") return !d;
      if (view === "saved") return d === "saved";
      return d === "approved" || d === "rejected";
    });
    if (workMode.length) list = list.filter((j) => workMode.includes(j.workMode));
    return [...list].sort((a, b) => (sort === "match" ? b.match - a.match : a.postedDays - b.postedDays));
  }, [decisions, view, workMode, sort]);

  const decide = (ids: string[], d: Decision) => {
    setDecisions((prev) => ({ ...prev, ...Object.fromEntries(ids.map((id) => [id, d])) }));
    setSelected((s) => s.filter((id) => !ids.includes(id)));
    const verb = d === "approved" ? "Approved" : d === "rejected" ? "Rejected" : "Saved";
    notifications.show({
      color: d === "rejected" ? "red" : "green",
      title: `${verb} ${ids.length} job${ids.length > 1 ? "s" : ""}`,
      message:
        d === "approved"
          ? "Sarah will apply with your approved resume and log it in your tracker."
          : d === "rejected"
            ? "Your feedback tunes the next batch."
            : "You'll find it under Saved.",
    });
  };

  const pendingCount = pendingJobs.filter((j) => !decisions[j.id]).length;

  return (
    <>
      <PageHeader
        title="Job approvals"
        description="Your recruiter curates roles that match your criteria. Nothing is submitted until you approve it or set an auto-approve rule."
        actions={
          <Button variant="default" leftSection={<IconSparkles size={16} />} onClick={auto.open}>
            Auto-approve rules {autoEnabled && <Badge ml={6} size="xs" color="green">On</Badge>}
          </Button>
        }
      />

      <Card mb="lg" p="md">
        <Group justify="space-between" gap="sm">
          <SegmentedControl
            value={view}
            onChange={setView}
            data={[
              { label: `Pending (${pendingCount})`, value: "pending" },
              { label: "Saved", value: "saved" },
              { label: "Decided", value: "decided" },
            ]}
          />
          <Group gap="sm">
            <MultiSelect
              placeholder={workMode.length ? undefined : "Work mode"}
              data={["Remote", "Hybrid", "Onsite"]}
              value={workMode}
              onChange={setWorkMode}
              clearable
              w={220}
            />
            <Select
              value={sort}
              onChange={setSort}
              data={[
                { value: "match", label: "Best match" },
                { value: "new", label: "Newest" },
              ]}
              w={150}
              allowDeselect={false}
            />
          </Group>
        </Group>
        {view === "pending" && selected.length > 0 && (
          <Group mt="md" p="sm" bg="var(--mantine-color-brand-light)" style={{ borderRadius: 8 }} justify="space-between">
            <Text size="sm" fw={500}>
              {selected.length} selected
            </Text>
            <Group gap="xs">
              <Button size="xs" variant="default" onClick={() => setSelected([])}>
                Clear
              </Button>
              <Button size="xs" leftSection={<IconChecks size={14} />} onClick={() => decide(selected, "approved")}>
                Approve selected
              </Button>
            </Group>
          </Group>
        )}
      </Card>

      {jobs.length === 0 ? (
        <Card py={60}>
          <Stack align="center" gap="xs">
            <ThemeIcon size={56} radius="xl" variant="light" color="green">
              <IconCheck size={28} />
            </ThemeIcon>
            <Title order={4}>You&apos;re all caught up</Title>
            <Text c="dimmed" size="sm">
              Sarah sends new batches most weekdays. We&apos;ll notify you when the next one arrives.
            </Text>
          </Stack>
        </Card>
      ) : (
        <SimpleGrid cols={{ base: 1, md: 2 }} spacing="lg">
          {jobs.map((job) => {
            const d = decisions[job.id];
            return (
              <Card key={job.id} className="hover-lift">
                <Group justify="space-between" align="flex-start" wrap="nowrap">
                  <Group align="flex-start" wrap="nowrap" gap="sm">
                    {view === "pending" && (
                      <Checkbox
                        mt={4}
                        checked={selected.includes(job.id)}
                        onChange={(e) =>
                          setSelected((s) => (e.currentTarget.checked ? [...s, job.id] : s.filter((x) => x !== job.id)))
                        }
                        aria-label={`Select ${job.title}`}
                      />
                    )}
                    <div>
                      <Text fw={700} size="lg" lh={1.3}>
                        {job.title}
                      </Text>
                      <Group gap={6} mt={2}>
                        <IconBuilding size={14} color="var(--mantine-color-dimmed)" />
                        <Text size="sm" c="dimmed">
                          {job.company} · {job.industry}
                        </Text>
                      </Group>
                    </div>
                  </Group>
                  <MatchBadge score={job.match} />
                </Group>

                <Group gap="lg" mt="md">
                  <Group gap={6}>
                    <IconMapPin size={15} color="var(--mantine-color-dimmed)" />
                    <Text size="sm">
                      {job.location} · {job.workMode}
                    </Text>
                  </Group>
                  <Group gap={6}>
                    <IconCurrencyDollar size={15} color="var(--mantine-color-dimmed)" />
                    <Text size="sm">{job.salary ?? "Not disclosed"}</Text>
                  </Group>
                  <Group gap={6}>
                    <IconClockHour4 size={15} color="var(--mantine-color-dimmed)" />
                    <Text size="sm">{job.postedDays === 0 ? "Today" : `${job.postedDays}d ago`}</Text>
                  </Group>
                </Group>

                <Alert variant="light" color="brand" mt="md" icon={<IconInfoCircle size={16} />} title="Why Sarah picked this">
                  {job.rationale}
                </Alert>

                <Group justify="space-between" mt="md">
                  <Badge variant="outline" color="gray">
                    Source: {job.source}
                  </Badge>
                  {d && d !== "saved" ? (
                    <Badge color={d === "approved" ? "green" : "red"} size="lg">
                      {d === "approved" ? "Approved" : "Rejected"}
                    </Badge>
                  ) : (
                    <Group gap="xs">
                      <Tooltip label="Ask a question">
                        <ActionIcon variant="default" size="lg" onClick={() => setAskJob(job)} aria-label="Ask a question">
                          <IconMessageQuestion size={18} />
                        </ActionIcon>
                      </Tooltip>
                      {d !== "saved" && (
                        <Tooltip label="Save for later">
                          <ActionIcon variant="default" size="lg" onClick={() => decide([job.id], "saved")} aria-label="Save for later">
                            <IconBookmark size={18} />
                          </ActionIcon>
                        </Tooltip>
                      )}
                      <Button variant="light" color="red" leftSection={<IconX size={16} />} onClick={() => setRejectJob(job)}>
                        Reject
                      </Button>
                      <Button color="green" leftSection={<IconCheck size={16} />} onClick={() => decide([job.id], "approved")}>
                        Approve
                      </Button>
                    </Group>
                  )}
                </Group>
              </Card>
            );
          })}
        </SimpleGrid>
      )}

      <Modal opened={!!rejectJob} onClose={() => setRejectJob(null)} title={<Text fw={700}>Why isn&apos;t this a fit?</Text>} centered>
        <Text size="sm" c="dimmed" mb="md">
          {rejectJob?.title} at {rejectJob?.company}. Your reason recalibrates the next batch of jobs.
        </Text>
        <Radio.Group value={reason} onChange={setReason}>
          <Stack gap="xs">
            {rejectReasons.map((r) => (
              <Radio key={r} value={r} label={r} />
            ))}
          </Stack>
        </Radio.Group>
        <Textarea mt="md" placeholder="Anything else Sarah should know? (optional)" autosize minRows={2} />
        <Group justify="flex-end" mt="lg">
          <Button variant="default" onClick={() => setRejectJob(null)}>
            Cancel
          </Button>
          <Button
            color="red"
            onClick={() => {
              if (rejectJob) decide([rejectJob.id], "rejected");
              setRejectJob(null);
            }}
          >
            Reject job
          </Button>
        </Group>
      </Modal>

      <Modal opened={!!askJob} onClose={() => setAskJob(null)} title={<Text fw={700}>Ask Sarah about this role</Text>} centered>
        <Text size="sm" c="dimmed" mb="sm">
          {askJob?.title} at {askJob?.company}
        </Text>
        <Textarea placeholder="e.g. Do we know who this role reports to?" autosize minRows={3} data-autofocus />
        <Group justify="flex-end" mt="lg">
          <Button
            onClick={() => {
              setAskJob(null);
              notifications.show({ title: "Question sent", message: "Sarah will reply in Messages.", color: "brand" });
            }}
          >
            Send question
          </Button>
        </Group>
      </Modal>

      <Modal opened={autoOpen} onClose={auto.close} title={<Text fw={700}>Auto-approve rules</Text>} size="lg" centered>
        <Text size="sm" c="dimmed" mb="md">
          Jobs that meet every rule below are approved and applied to without waiting for you. Everything else still
          comes to this queue. You can turn this off any time.
        </Text>
        <Stack>
          <Switch label="Enable auto-approve" checked={autoEnabled} onChange={(e) => setAutoEnabled(e.currentTarget.checked)} />
          <Select label="Minimum match score" data={["95%", "90%", "85%"]} defaultValue="90%" disabled={!autoEnabled} />
          <MultiSelect label="Work mode" data={["Remote", "Hybrid", "Onsite"]} defaultValue={["Remote", "Hybrid"]} disabled={!autoEnabled} />
          <Select label="Minimum base salary" data={["$180K", "$200K", "$220K"]} defaultValue="$200K" disabled={!autoEnabled} />
          <Checkbox label="Only titles at VP level or above" defaultChecked disabled={!autoEnabled} />
          <Checkbox label="Never auto-approve companies on my exclusion list" checked readOnly disabled={!autoEnabled} />
        </Stack>
        <Group justify="flex-end" mt="xl">
          <Button
            onClick={() => {
              auto.close();
              notifications.show({ title: "Rules saved", message: autoEnabled ? "Auto-approve is on." : "Auto-approve is off.", color: "green" });
            }}
          >
            Save rules
          </Button>
        </Group>
      </Modal>
    </>
  );
}
