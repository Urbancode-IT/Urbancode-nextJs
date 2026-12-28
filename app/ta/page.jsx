import {
  LocalizedHomePage,
  getLocalizedHomeMetadata,
} from "@/app/components/common/LocalizedPage";

export const metadata = getLocalizedHomeMetadata("ta");

export default function Page() {
  return <LocalizedHomePage locale="ta" />;
}
