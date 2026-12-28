import {
  LocalizedHomePage,
  getLocalizedHomeMetadata,
} from "@/app/components/common/LocalizedPage";

export const metadata = getLocalizedHomeMetadata("hi");

export default function Page() {
  return <LocalizedHomePage locale="hi" />;
}
