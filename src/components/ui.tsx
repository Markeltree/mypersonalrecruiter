"use client";

import { Badge, Card, Group, Stack, Text, ThemeIcon, Title, type MantineColor } from "@mantine/core";
import type { Stage } from "@/lib/mock";

export function PageHeader({
  title,
  description,
  actions,
}: {
  title: string;
  description?: React.ReactNode;
  actions?: React.ReactNode;
}) {
  return (
    <Group justify="space-between" align="flex-end" mb="xl" gap="md">
      <Stack gap={4}>
        <Title order={2}>{title}</Title>
        {description && (
          <Text c="dimmed" size="sm" maw={720}>
            {description}
          </Text>
        )}
      </Stack>
      {actions && <Group gap="sm">{actions}</Group>}
    </Group>
  );
}

export function StatCard({
  label,
  value,
  hint,
  icon: Icon,
  color = "brand",
}: {
  label: string;
  value: React.ReactNode;
  hint?: React.ReactNode;
  icon: React.ComponentType<{ size?: number | string; stroke?: number }>;
  color?: MantineColor;
}) {
  return (
    <Card>
      <Group justify="space-between" align="flex-start" wrap="nowrap">
        <div>
          <Text size="xs" c="dimmed" tt="uppercase" fw={600} style={{ letterSpacing: 0.5 }}>
            {label}
          </Text>
          <Text fz={28} fw={700} mt={4} lh={1.1}>
            {value}
          </Text>
          {hint && (
            <Text size="xs" c="dimmed" mt={6}>
              {hint}
            </Text>
          )}
        </div>
        <ThemeIcon size={42} radius="md" variant="light" color={color}>
          <Icon size={22} stroke={1.7} />
        </ThemeIcon>
      </Group>
    </Card>
  );
}

export const stageColor: Record<Stage, MantineColor> = {
  Approved: "gray",
  Applied: "blue",
  Responded: "cyan",
  Screening: "teal",
  Interview: "violet",
  Final: "grape",
  Offer: "green",
  Accepted: "green",
  Rejected: "red",
  Withdrawn: "gray",
  "On hold": "yellow",
};

export function StageBadge({ stage }: { stage: Stage }) {
  return <Badge color={stageColor[stage]}>{stage}</Badge>;
}

export function MatchBadge({ score }: { score: number }) {
  const color = score >= 88 ? "green" : score >= 78 ? "teal" : "yellow";
  return (
    <Badge color={color} variant="light" size="lg">
      {score}% match
    </Badge>
  );
}

export const money = (n: number) =>
  n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
