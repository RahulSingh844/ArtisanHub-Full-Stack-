import MainLayout from "../../components/layout/MainLayout";
import Hero from "../../components/common/Hero";
import Categories from "../../components/common/Categories";
import TrendingCreators from "../../components/common/TrendingCreators";

function Home() {
  return (
    <MainLayout>
      <Hero />
      <Categories />
      <TrendingCreators />
    </MainLayout>
  );
}

export default Home;