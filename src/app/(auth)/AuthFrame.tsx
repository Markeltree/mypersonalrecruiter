"use client";

import { Box, Group, Stack, Text, ThemeIcon, Title, SimpleGrid } from "@mantine/core";
import { IconCheck } from "@tabler/icons-react";
import { Logo } from "@/components/Logo";

const points = [
  "A dedicated recruiter applies to roles you approve",
  "A certified coach prepares you for every interview",
  "Executive resume and LinkedIn rewrite",
  "6-month written-offer guarantee",
];

export function AuthFrame({ children }: { children: React.ReactNode }) {
  return (
    <SimpleGrid cols={{ base: 1, md: 2 }} spacing={0} mih="100dvh">
      <Box
        visibleFrom="md"
        p={56}
        style={{
          background:
            "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.08), transparent 40%), linear-gradient(160deg, var(--mantine-color-brand-9), #0a1d3d)",
          color: "white",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <Group gap={10}>
          <Text fw={700} ff="var(--font-serif)" size="lg">
            My Personal Recruiter
          </Text>
        </Group>
        <Stack gap="xl" maw={460}>
          <Title order={1} fz={40} lh={1.15}>
            Your job search, run by a team that works for you.
          </Title>
          <Stack gap="sm">
            {points.map((p) => (
              <Group key={p} gap="sm" wrap="nowrap">
                <ThemeIcon size={22} radius="xl" color="accent">
                  <IconCheck size={14} />
                </ThemeIcon>
                <Text size="sm" opacity={0.9}>
                  {p}
                </Text>
              </Group>
            ))}
          </Stack>
        </Stack>
        <Text size="xs" opacity={0.6}>
          Confidential by design. Your current employer is never contacted.
        </Text>
      </Box>
      <Box p={{ base: "lg", sm: 48 }} style={{ display: "flex", flexDirection: "column" }}>
        <Box hiddenFrom="md" mb="xl">
          <Logo href="/login" />
        </Box>
        <Box style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Box w="100%" maw={520}>
            {children}
          </Box>
        </Box>
      </Box>
    </SimpleGrid>
  );
}
