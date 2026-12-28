import {
  Button,
  Card,
  Container,
  Group,
  MantineProvider,
  SegmentedControl,
  Select,
  SimpleGrid,
  Stack,
  Text,
  Title,
} from '@mantine/core';
import { useEffect, useState } from 'react';
import { CityClockCard } from './components/CityClockCard';
import { addCity, availableCities, removeCity } from './domain/logic';
import { loadSettings, saveSettings } from './domain/storage';
import { defaultSettings, findCity, type ClockSettings } from './domain/types';

export default function App() {
  const [settings, setSettings] = useState<ClockSettings>(() => loadSettings());
  const [now, setNow] = useState(() => new Date());
  const [candidate, setCandidate] = useState<string | null>(null);

  useEffect(() => {
    saveSettings(settings);
  }, [settings]);

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const cities = settings.cityIds.map((id) => findCity(id)).filter((city) => city !== undefined);
  const available = availableCities(settings.cityIds);

  function handleAdd() {
    if (!candidate) return;
    setSettings((prev) => ({ ...prev, cityIds: addCity(prev.cityIds, candidate) }));
    setCandidate(null);
  }

  return (
    <MantineProvider defaultColorScheme="auto">
      <Container size="lg" py="xl">
        <Stack gap="lg">
          <div>
            <Title order={1}>世界時計ツール</Title>
            <Text c="dimmed">
              主要都市の現在時刻を並べて表示します。1秒ごとに更新され、夏時間にも自動で追随します。表示する都市と表示形式はブラウザの
              localStorage に保存されます。
            </Text>
          </div>

          <Card withBorder padding="lg">
            <Group align="flex-end" wrap="wrap">
              <Select
                label="追加する都市"
                placeholder="都市を選択"
                data={available.map((city) => ({
                  value: city.id,
                  label: `${city.name}（${city.country}）`,
                }))}
                value={candidate}
                onChange={setCandidate}
                disabled={available.length === 0}
                w={260}
              />
              <Button onClick={handleAdd} disabled={!candidate}>
                都市を追加
              </Button>
              <div>
                <Text size="sm" fw={500} mb={4}>
                  表示形式
                </Text>
                <SegmentedControl
                  aria-label="表示形式"
                  data={[
                    { label: '24時間', value: '24' },
                    { label: '12時間', value: '12' },
                  ]}
                  value={settings.hour12 ? '12' : '24'}
                  onChange={(value) => setSettings((prev) => ({ ...prev, hour12: value === '12' }))}
                />
              </div>
              <Button
                variant="default"
                onClick={() => {
                  setSettings(defaultSettings());
                  setCandidate(null);
                }}
              >
                初期設定に戻す
              </Button>
            </Group>
          </Card>

          <SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }}>
            {cities.map((city) => (
              <CityClockCard
                key={city.id}
                city={city}
                now={now}
                hour12={settings.hour12}
                canRemove={cities.length > 1}
                onRemove={(id) =>
                  setSettings((prev) => ({ ...prev, cityIds: removeCity(prev.cityIds, id) }))
                }
              />
            ))}
          </SimpleGrid>
        </Stack>
      </Container>
    </MantineProvider>
  );
}
