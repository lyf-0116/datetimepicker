import {
  createDateTimeSetEvtParams,
  createDismissEvtParams,
  createNeutralEvtParams,
  normalizeNativeEvent,
} from '../src/eventCreators';
import {ANDROID_EVT_TYPE, EVENT_TYPE_SET} from '../src/constants';

describe('eventCreators', () => {
  const date = new Date(156e10);
  const timestamp = date.getTime();
  const utcOffset = 480;

  it.each([
    [createDateTimeSetEvtParams(date, utcOffset), EVENT_TYPE_SET],
    [createDismissEvtParams(date, utcOffset), ANDROID_EVT_TYPE.dismissed],
    [
      createNeutralEvtParams(date, utcOffset),
      ANDROID_EVT_TYPE.neutralButtonPressed,
    ],
  ])('always emits timestamp and utcOffset together', ([event], type) => {
    expect(event).toEqual({
      type,
      nativeEvent: {
        timestamp,
        utcOffset,
      },
    });
  });

  it('prefers the native dismiss payload over the JS snapshot', () => {
    expect(
      normalizeNativeEvent({timestamp: timestamp + 60000, utcOffset: 60}, date),
    ).toEqual({
      timestamp: timestamp + 60000,
      utcOffset: 60,
    });
  });

  it('falls back to the supplied date when native omits the payload', () => {
    expect(normalizeNativeEvent(undefined, date)).toEqual({
      timestamp,
      utcOffset: -date.getTimezoneOffset(),
    });
  });

  it('can use a native timestamp with the original date argument', () => {
    const timestampFromOpen = timestamp - 60000;
    const [event, eventDate] = createDismissEvtParams(
      date,
      utcOffset,
      timestampFromOpen,
    );

    expect(event.nativeEvent.timestamp).toBe(timestampFromOpen);
    expect(eventDate).toBe(date);
  });
});
