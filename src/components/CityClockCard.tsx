import { Button, Card, Group, Stack, Text, Title } from '@mantine/core';
import { formatCityClock } from '../domain/logic';
import type { City } from '../domain/types';

interface CityClockCardProps {
  city: City;
  now: Date;
  hour12: boolean;
  canRemove: boolean;
  onRemove: (id: string) => void;
}

/** 1都市分の現在時刻カード。 */
export function CityClockCard({ city, now, hour12, canRemove, onRemove }: CityClockCardProps) {
  const clock = formatCityClock(now, city, hour12);
  return (
    <Card withBorder padding="lg" aria-label={`${city.name}の時刻`}>
      <Stack gap="xs">
        <Group justify="space-between" align="flex-start">
          <div>
            <Title order={2} size="h4">
              {city.name}
            </Title>
            <Text c="dimmed" size="sm">
              {city.country}
            </Text>
          </div>
          <Button
            variant="subtle"
            color="red"
            size="sm"
            disabled={!canRemove}
            aria-label={`${city.name}を削除`}
            onClick={() => onRemove(city.id)}
          >
            削除
          </Button>
        </Group>
        <Text size="2rem" fw={700} lh={1.2}>
          {clock.time}
        </Text>
        <Text>{clock.dateLabel}</Text>
        <Text c="dimmed" size="sm">
          {clock.offsetLabel}（{city.timeZone}）
        </Text>
      </Stack>
    </Card>
  );
}
