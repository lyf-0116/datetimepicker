/**
 * @flow strict-local
 */
import type {DateTimePickerEvent} from './types';
import {ANDROID_EVT_TYPE, EVENT_TYPE_SET} from './constants';

type DateTimePickerEventType = $Values<typeof ANDROID_EVT_TYPE>;

type NativeEventPayload = $ReadOnly<{
  timestamp?: number,
  utcOffset?: number,
  ...
}>;

/**
 * Native code is the only place that knows the picker's effective time zone.
 * Fall back to the supplied date only for older native builds that omitted the
 * payload, so events always contain both keys.
 */
export const normalizeNativeEvent = (
  nativeEvent: ?NativeEventPayload,
  fallbackDate: Date,
): {timestamp: number, utcOffset: number} => {
  return {
    timestamp: nativeEvent?.timestamp ?? fallbackDate.getTime(),
    utcOffset: nativeEvent?.utcOffset ?? -fallbackDate.getTimezoneOffset(),
  };
};

/**
 * The single constructor for picker event payloads.
 */
export const createPickerEventParams = (
  type: DateTimePickerEventType,
  timestamp: number,
  utcOffset: number,
  date: Date,
): [DateTimePickerEvent, Date] => {
  return [
    {
      type,
      nativeEvent: {
        timestamp,
        utcOffset,
      },
    },
    date,
  ];
};

export const createDateTimeSetEvtParams = (
  date: Date,
  utcOffset: number,
): [DateTimePickerEvent, Date] => {
  return createPickerEventParams(
    EVENT_TYPE_SET,
    date.getTime(),
    utcOffset,
    date,
  );
};

export const createDismissEvtParams = (
  date: Date,
  utcOffset: number,
  timestamp: number = date.getTime(),
): [DateTimePickerEvent, Date] => {
  return createPickerEventParams(
    ANDROID_EVT_TYPE.dismissed,
    timestamp,
    utcOffset,
    date,
  );
};

export const createNeutralEvtParams = (
  date: Date,
  utcOffset: number,
  timestamp: number = date.getTime(),
): [DateTimePickerEvent, Date] => {
  return createPickerEventParams(
    ANDROID_EVT_TYPE.neutralButtonPressed,
    timestamp,
    utcOffset,
    date,
  );
};
