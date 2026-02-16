import { HelloWidget } from "@/widget/HelloWidget";
import { View } from "react-native";
import { WidgetPreview } from "react-native-android-widget";

export default function Index() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <WidgetPreview
        renderWidget={() => <HelloWidget />}
        width={320}
        height={200}
      />
    </View>
  );
}
