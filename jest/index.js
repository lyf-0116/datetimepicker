/**
 * @format
 * @flow strict-local
 */
import * as androidUtils from '../src/androidUtils';
import {DATE_SET_ACTION, DISMISS_ACTION} from '../src/constants';
import type {PresentPickerCallback} from '../src/androidUtils';

export const mockAndroidDialogDateChange = (datePickedByUser: Date) => {
  jest.spyOn(androidUtils, 'getOpenPicker').mockImplementation(() => {
    // $FlowFixMe[missing-local-annot]
    async function fakeDateTimePickerAndroidOpener({
      value: timestampFromPickerValueProp,
    }) {
      const pickedDate = new Date(timestampFromPickerValueProp);
      pickedDate.setTime(datePickedByUser.getTime());

      return {
        action: DATE_SET_ACTION,
        timestamp: pickedDate.getTime(),
        utcOffset: 0,
      };
    }
    return (fakeDateTimePickerAndroidOpener: PresentPickerCallback);
  });
};

export const mockAndroidDialogDismissal = () => {
  jest.spyOn(androidUtils, 'getOpenPicker').mockImplementation(() => {
    // $FlowFixMe[missing-local-annot]
    async function fakeDateTimePickerAndroidOpener({value}) {
      const date = new Date(value);
      return {
        action: DISMISS_ACTION,
        timestamp: date.getTime(),
        utcOffset: -date.getTimezoneOffset(),
      };
    }
    return (fakeDateTimePickerAndroidOpener: PresentPickerCallback);
  });
};
