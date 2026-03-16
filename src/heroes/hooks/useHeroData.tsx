import { getHeroAction } from '../actions/get-hero.action';
import { useQuery } from '@tanstack/react-query';

export const useHeroData = (heroName: string) => {
    return useQuery({
        queryKey: ['heroes', heroName],
        queryFn: () => getHeroAction(heroName),
        staleTime: 1000 * 60 * 5,
        retry: false
    });
}


