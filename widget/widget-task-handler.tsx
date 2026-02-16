import React from "react";
import type { ColorProp, WidgetTaskHandlerProps } from "react-native-android-widget";
import { HelloWidget } from "./HelloWidget";
import { CounterWidget } from "./CounterWidget";
import Storage from 'expo-sqlite/kv-store';
import { Linking } from "react-native";

const nameToWidget = {
  Hello: HelloWidget,
  Counter: CounterWidget
};

export const COUNTER_STORAGE_KEY = "CounterWidget:Count";
export const COUNTER_BACKGROUND_KEY = "CounterWidget:BackgroundColor";

export function getStoredBackgroundColor(): ColorProp {
  return (Storage.getItemSync(COUNTER_BACKGROUND_KEY) ||
    "#1F2937") as ColorProp;
}

function getStorageData(): { count: number; backgroundColor: ColorProp } {
  const stored = Storage.getItemSync(COUNTER_STORAGE_KEY);
  const count = stored ? Number(stored) : 0;
  const backgroundColor = getStoredBackgroundColor();

  return { count, backgroundColor };
}


export async function widgetTaskHandler(props: WidgetTaskHandlerProps) {
  const widgetInfo = props.widgetInfo;
  const Widget =
    nameToWidget[widgetInfo.widgetName as keyof typeof nameToWidget]as any;

  switch (props.widgetAction) {
    case "WIDGET_ADDED": {
      if (widgetInfo.widgetName === "Counter") {
        const { count, backgroundColor } = getStorageData();
        props.renderWidget(
          <CounterWidget count={count} backgroundColor={backgroundColor} />
        );
      } else {
        props.renderWidget(<Widget {...widgetInfo} />);
      }
      break;
    }
    case "WIDGET_UPDATE":{
      if (widgetInfo.widgetName === "Counter") {
        const { count, backgroundColor } = getStorageData();
        props.renderWidget(
          <CounterWidget count={count} backgroundColor={backgroundColor} />
        );
      } else {
        props.renderWidget(<Widget {...widgetInfo} />);
      }
      break;
    }

    case "WIDGET_RESIZED":{
      if (widgetInfo.widgetName === "Counter") {
        const { count, backgroundColor } = getStorageData();
        props.renderWidget(
          <CounterWidget count={count} backgroundColor={backgroundColor} />
        );
      } else {
        props.renderWidget(<Widget {...widgetInfo} />);
      }
      break;
    }

    case "WIDGET_DELETED":
      // Not needed for now
      break;

    case "WIDGET_CLICK":{
      if (props.clickAction === "OPEN_APP") {
        Linking.openURL("androidwidget://index");
        break;
      }

      if (widgetInfo.widgetName === "Counter") {
        const currentValue = Number(props.clickActionData?.value) || 0;
        const backgroundColor = (props.clickActionData?.backgroundColor || 
          getStoredBackgroundColor()) as ColorProp;

          const count = currentValue + (props.clickAction === "INCREMENT" ? 1 : -1);

          props.renderWidget(
            <CounterWidget count={count} backgroundColor={backgroundColor} />
          );

         Storage.setItemSync(COUNTER_STORAGE_KEY, `${count}`)

      }

      break;
    }
    default:
      break;
  }
}
