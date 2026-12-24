import { useState } from 'react';

import {
  Button,
  DateField,
  Flex,
  Grid,
  Input,
  Label,
  Slider,
  Stack,
  Text,
  Textarea,
} from '../../../design-system';

import { Specimen } from './specimen';

export const Controls = () => {
  const [day, setDay] = useState('');
  const [level, setLevel] = useState(50);

  return (
    <>
      <Specimen title="Button" note="The mark inside becomes the occasion's shape on hover.">
        <Flex className="flex-wrap gap-3">
          <Button>Solid</Button>
          <Button variant="outline">Outline</Button>
          <Button disabled>Disabled</Button>
        </Flex>
      </Specimen>
      <Specimen
        title="Fields"
        note="A date opens the calendar. Arrow keys move by day and week, Page Up and Page Down by month."
      >
        <Grid className="gap-8 md:grid-cols-2">
          <Stack>
            <Label htmlFor="specimen-date">Date</Label>
            <DateField id="specimen-date" value={day} onChange={setDay} />
          </Stack>
          <Stack>
            <Label htmlFor="specimen-text">Text</Label>
            <Input id="specimen-text" placeholder="Write here" />
          </Stack>
          <Stack>
            <Label htmlFor="specimen-slider">Slider</Label>
            <Slider id="specimen-slider" value={level} onValueChange={setLevel} />
          </Stack>
          <Stack>
            <Label htmlFor="specimen-note">Long text</Label>
            <Textarea id="specimen-note" />
          </Stack>
        </Grid>
      </Specimen>
      <Specimen
        title="Tripod scrollbar"
        note="It runs down the right edge of every page on computers. Phones and tablets keep their own."
      >
        <Text className="max-w-[34em]">
          Drag the camera to scroll, or press above or below it to move one screen. The legs are
          tall and narrow at the top of a page and spread as the camera comes down.
        </Text>
      </Specimen>
    </>
  );
};
