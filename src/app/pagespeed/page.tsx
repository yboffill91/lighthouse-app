interface Props {
  searchParams: { url: string };
}

const PageSpeedInsightsPage = async ({ searchParams }: Props) => {
  const {url} = await searchParams

  return <div>{url}</div>;
};

export default PageSpeedInsightsPage;
