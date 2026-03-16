import { cn } from '@/lib/utils';
import { NavigationMenu, NavigationMenuItem, NavigationMenuLink, NavigationMenuList } from '@radix-ui/react-navigation-menu'
import { Link, useLocation } from 'react-router'

export const CustomMenu = () => {

    const { pathname } = useLocation();

    const isActive = (path: string) => {
        console.log(pathname === path);

        return pathname === path;
    }

    return (
        <NavigationMenu>
            <NavigationMenuList className='flex flex-row gap-2'>
                {/*home*/}
                <NavigationMenuItem>
                    <NavigationMenuLink asChild className={cn(isActive('/') && 'bg-slate-200', 'p-2 rounded-md')}>
                        <Link to="/">Home</Link>
                    </NavigationMenuLink>
                </NavigationMenuItem>

                {/*seach*/}
                <NavigationMenuItem>
                    <NavigationMenuLink asChild className={cn(isActive('/search') && 'bg-slate-200', 'p-2 rounded-md')}>
                        <Link to="/search">Search Superheroes</Link>
                    </NavigationMenuLink>
                </NavigationMenuItem>

            </NavigationMenuList >
        </NavigationMenu >
    )
}
