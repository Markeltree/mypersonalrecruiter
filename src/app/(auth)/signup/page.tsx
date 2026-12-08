"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Anchor,
  Badge,
  Button,
  Checkbox,
  Group,
  List,
  Paper,
  PasswordInput,
  PinInput,
  Radio,
  SimpleGrid,
  Stack,
  Stepper,
  Text,
  TextInput,
  ThemeIcon,
  Title,
  Divider,
} from "@mantine/core";
import { IconCheck, IconLock } from "@tabler/icons-react";
import { AuthFrame } from "../AuthFrame";
import { plans } from "@/lib/mock";
import { money } from "@/components/ui";

export default function SignupPage() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [plan, setPlan] = useState("Standard");
  const [boost, setBoost] = useState(false);
  const chosen = plans.find((p) => p.name === plan)!;

  return (
    <AuthFrame>
      <Stepper active={step} size="xs" mb="xl" allowNextStepsSelect={false}>
        <Stepper.Step label="Account" />
        <Stepper.Step label="Verify" />
        <Stepper.Step label="Plan" />
        <Stepper.Step label="Payment" />
      </Stepper>

      {step === 0 && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setStep(1);
          }}
        >
          <Title order={2}>Create your account</Title>
          <Text c="dimmed" size="sm" mb="lg">
            Free to create. You choose a plan next.
          </Text>
          <Stack>
            <SimpleGrid cols={2}>
              <TextInput label="First name" required />
              <TextInput label="Last name" required />
            </SimpleGrid>
            <TextInput label="Email" type="email" required />
            <PasswordInput label="Password" description="At least 10 characters" required />
            <TextInput label="Referral or affiliate code" placeholder="Optional" />
            <Checkbox required label={<>I agree to the <Anchor href="#" size="sm">Terms</Anchor> and <Anchor href="#" size="sm">Privacy Policy</Anchor></>} />
            <Button type="submit" size="md">
              Continue
            </Button>
          </Stack>
          <Text ta="center" size="sm" mt="lg">
            Already have an account?{" "}
            <Anchor component={Link} href="/login" fw={600}>
              Sign in
            </Anchor>
          </Text>
        </form>
      )}

      {step === 1 && (
        <Stack align="center" ta="center">
          <Title order={2}>Check your email</Title>
          <Text c="dimmed" size="sm">
            We sent a 6-digit code to verify your address.
          </Text>
          <PinInput length={6} size="lg" type="number" oneTimeCode my="md" />
          <Button size="md" fullWidth onClick={() => setStep(2)}>
            Verify email
          </Button>
          <Anchor size="sm">Resend code</Anchor>
        </Stack>
      )}

      {step === 2 && (
        <>
          <Title order={2}>Choose your plan</Title>
          <Text c="dimmed" size="sm" mb="lg">
            Every plan includes the 6-month offer guarantee. Change or cancel any time.
          </Text>
          <Radio.Group value={plan} onChange={setPlan}>
            <Stack gap="sm">
              {plans.map((p) => (
                <Radio.Card key={p.name} value={p.name} p="md" radius="md">
                  <Group wrap="nowrap" align="flex-start">
                    <Radio.Indicator />
                    <div style={{ flex: 1 }}>
                      <Group justify="space-between">
                        <Group gap="xs">
                          <Text fw={700}>{p.name}</Text>
                          {p.name === "Standard" && <Badge color="accent">Most popular</Badge>}
                        </Group>
                        <Text fw={700}>
                          {money(p.price)}
                          <Text span size="xs" c="dimmed">
                            /mo
                          </Text>
                        </Text>
                      </Group>
                      <Text size="xs" c="dimmed" mt={4}>
                        {p.features.slice(0, 3).join(" · ")}
                      </Text>
                    </div>
                  </Group>
                </Radio.Card>
              ))}
            </Stack>
          </Radio.Group>
          <Checkbox mt="md" checked={boost} onChange={(e) => setBoost(e.currentTarget.checked)} label="Add Career Boost ($549 one-time): resume, letters, LinkedIn content and 1 hour of coaching" />
          <Group justify="space-between" mt="xl">
            <Button variant="default" onClick={() => setStep(1)}>
              Back
            </Button>
            <Button onClick={() => setStep(3)}>Continue to payment</Button>
          </Group>
        </>
      )}

      {step === 3 && (
        <>
          <Title order={2}>Payment</Title>
          <Text c="dimmed" size="sm" mb="lg">
            You won&apos;t be charged until you confirm.
          </Text>
          <Paper withBorder p="md" mb="md">
            <Group justify="space-between">
              <Text size="sm">{chosen.name} plan (monthly)</Text>
              <Text size="sm" fw={600}>
                {money(chosen.price)}
              </Text>
            </Group>
            {boost && (
              <Group justify="space-between" mt={6}>
                <Text size="sm">Career Boost (one-time)</Text>
                <Text size="sm" fw={600}>
                  {money(549)}
                </Text>
              </Group>
            )}
            <Divider my="sm" />
            <Group justify="space-between">
              <Text fw={700}>Due today</Text>
              <Text fw={700}>{money(chosen.price + (boost ? 549 : 0))}</Text>
            </Group>
          </Paper>
          <Stack>
            <TextInput label="Name on card" required />
            <TextInput label="Card number" placeholder="1234 1234 1234 1234" />
            <SimpleGrid cols={2}>
              <TextInput label="Expiry" placeholder="MM / YY" />
              <TextInput label="CVC" placeholder="123" />
            </SimpleGrid>
            <Button size="md" leftSection={<IconLock size={16} />} onClick={() => router.push("/onboarding")}>
              Subscribe & start onboarding
            </Button>
            <Button variant="default">Pay with PayPal</Button>
            <List size="xs" c="dimmed" spacing={4} icon={<ThemeIcon size={14} radius="xl" color="green" variant="light"><IconCheck size={10} /></ThemeIcon>}>
              <List.Item>Secure checkout. Card details are handled by the payment provider.</List.Item>
              <List.Item>Invoices are emailed and stored in Plan & billing.</List.Item>
            </List>
          </Stack>
        </>
      )}
    </AuthFrame>
  );
}
