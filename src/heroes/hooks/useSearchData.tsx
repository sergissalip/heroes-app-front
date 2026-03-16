import { useQuery } from '@tanstack/react-query';
import { searchHeroesAction } from '../actions/search-heroes.action';

interface Props {
    name: string;
    strength?: string;
}

export const useSearchData = ({ name, strength }: Props) => {
    return useQuery({
        queryKey: ['search', { name, strength }],
        queryFn: () => searchHeroesAction({ name, strength }),
        staleTime: 1000 * 60 * 5
    });
}