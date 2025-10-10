type Props = {
  children: React.ReactNode;
  sidebar: React.ReactNode;
};

export default function RootLayout({ children, sidebar }: Props) {
  return (
    <div
      className={
        "container grid grid-cols-[1fr_2fr] mt-12 px-16 gap-16 mx-auto"
      }
    >
      <aside className={""}>{sidebar}</aside>
      <section className={""}>{children}</section>
    </div>
  );
}
