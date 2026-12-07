import AppLogoIcon from './app-logo-icon';

export default function AppLogo() {
    return (
        <>
            <div className="bg-primary text-primary-foreground flex aspect-square size-8 items-center justify-center rounded-sm">
                <AppLogoIcon className="size-5" />
            </div>
            <div className="ml-2 grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-semibold tracking-tight">Cagayan Museum</span>
                <span className="text-muted-foreground truncate text-[11px] tracking-wide uppercase">
                    Historical &amp; Research Center
                </span>
            </div>
        </>
    );
}
