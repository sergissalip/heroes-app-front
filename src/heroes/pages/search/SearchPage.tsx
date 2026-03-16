import { CustomJumbotron } from "@/components/custom/CustomJumbotron"
import { HeroStats } from "@/heroes/components/HeroStats"
import { SearchControls } from "./ui/SearchControls"
import { CustomBreadcrumb } from "@/components/custom/CustomBreadcrumb"
import { HeroGrid } from "@/heroes/components/HeroGrid"
import { useSearchParams } from "react-router"
import { useSearchData } from "@/heroes/hooks/useSearchData"

export const SearchPage = () => {

  const [searchParams] = useSearchParams();

  const name = searchParams.get('name') ?? '';
  const strength = searchParams.get('strength') ?? '';

  const { data: heroes = [] } = useSearchData({ name, strength });

  return (
    <>
      <CustomJumbotron
        title="Búsqueda de superheroes"
        description="Descubre, Explora y administra superHeroes y villanos"
      />

      <CustomBreadcrumb currentPage="Search heroes"
      // breadcrumbs={[
      //   { label: 'Home1', to: '/' },
      //   { label: 'Home1', to: '/' },
      //   { label: 'Home1', to: '/' },
      // ]}
      />

      {/* Stats Dashboard */}
      <HeroStats />

      <SearchControls />

      <HeroGrid heroes={heroes || []} />
    </>
  )
}

export default SearchPage