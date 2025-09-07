// @/widgets/ide/config/themes/index.ts

import active4d from "@/widgets/ide/config/themes/Active4D.json";
import allHallowsEve from "@/widgets/ide/config/themes/All Hallows Eve.json";
import amy from "@/widgets/ide/config/themes/Amy.json";
import birdsOfParadise from "@/widgets/ide/config/themes/Birds of Paradise.json";
import blackboard from "@/widgets/ide/config/themes/Blackboard.json";
import brillianceBlack from "@/widgets/ide/config/themes/Brilliance Black.json";
import brillianceDull from "@/widgets/ide/config/themes/Brilliance Dull.json";
import chromeDevTools from "@/widgets/ide/config/themes/Chrome DevTools.json";
import clouds from "@/widgets/ide/config/themes/Clouds.json";
import cloudsMidnight from "@/widgets/ide/config/themes/Clouds Midnight.json";
import cobalt from "@/widgets/ide/config/themes/Cobalt.json";
import cobalt2 from "@/widgets/ide/config/themes/Cobalt2.json";
import dawn from "@/widgets/ide/config/themes/Dawn.json";
import dominionDay from "@/widgets/ide/config/themes/Dominion Day.json";
import dracula from "@/widgets/ide/config/themes/Dracula.json";
import dreamweaver from "@/widgets/ide/config/themes/Dreamweaver.json";
import eiffel from "@/widgets/ide/config/themes/Eiffel.json";
import espressoLibre from "@/widgets/ide/config/themes/Espresso Libre.json";
import gitHub from "@/widgets/ide/config/themes/GitHub.json";
import gitHubDark from "@/widgets/ide/config/themes/GitHub Dark.json";
import gitHubLight from "@/widgets/ide/config/themes/GitHub Light.json";
import idle from "@/widgets/ide/config/themes/IDLE.json";
import idleFingers from "@/widgets/ide/config/themes/idleFingers.json";
import iPlastic from "@/widgets/ide/config/themes/iPlastic.json";
import katzenmilch from "@/widgets/ide/config/themes/Katzenmilch.json";
import krTheme from "@/widgets/ide/config/themes/krTheme.json";
import kuroirTheme from "@/widgets/ide/config/themes/Kuroir Theme.json";
import lazy from "@/widgets/ide/config/themes/LAZY.json";
import magicWbAmiga from "@/widgets/ide/config/themes/MagicWB (Amiga).json";
import merbivore from "@/widgets/ide/config/themes/Merbivore.json";
import merbivoreSoft from "@/widgets/ide/config/themes/Merbivore Soft.json";
import monoindustrial from "@/widgets/ide/config/themes/monoindustrial.json";
import monokai from "@/widgets/ide/config/themes/Monokai.json";
import monokaiBright from "@/widgets/ide/config/themes/Monokai Bright.json";
import nightOwl from "@/widgets/ide/config/themes/Night Owl.json";
import nord from "@/widgets/ide/config/themes/Nord.json";
import oceanicNext from "@/widgets/ide/config/themes/Oceanic Next.json";
import pastelsOnDark from "@/widgets/ide/config/themes/Pastels on Dark.json";
import slushAndPoppies from "@/widgets/ide/config/themes/Slush and Poppies.json";
import solarizedDark from "@/widgets/ide/config/themes/Solarized-dark.json";
import solarizedLight from "@/widgets/ide/config/themes/Solarized-light.json";
import spaceCadet from "@/widgets/ide/config/themes/SpaceCadet.json";
import sunburst from "@/widgets/ide/config/themes/Sunburst.json";
import textmateMacClassic from "@/widgets/ide/config/themes/Textmate (Mac Classic).json";
import themelist from "@/widgets/ide/config/themes/themelist.json";
import tomorrow from "@/widgets/ide/config/themes/Tomorrow.json";
import tomorrowNight from "@/widgets/ide/config/themes/Tomorrow-Night.json";
import tomorrowNightBlue from "@/widgets/ide/config/themes/Tomorrow-Night-Blue.json";
import tomorrowNightBright from "@/widgets/ide/config/themes/Tomorrow-Night-Bright.json";
import tomorrowNightEighties from "@/widgets/ide/config/themes/Tomorrow-Night-Eighties.json";
import twilight from "@/widgets/ide/config/themes/Twilight.json";
import upstreamSunburst from "@/widgets/ide/config/themes/Upstream Sunburst.json";
import vibrantInk from "@/widgets/ide/config/themes/Vibrant Ink.json";
import xcodeDefault from "@/widgets/ide/config/themes/Xcode_default.json";
import zenburnesque from "@/widgets/ide/config/themes/Zenburnesque.json";

export type Theme = {
    id: string;
    displayName: string;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    data: any;
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const createTheme = (displayName: string, data: any): Theme => {
    const id = displayName
        .replace(/[^a-zA-Z0-9]/g, "")
        .replace(/^(\d)/, "_$1");

    return { id, displayName, data };
};

export const THEMES = {
    Active4D: createTheme("Active4D", active4d),
    AllHallowsEve: createTheme("All Hallows Eve", allHallowsEve),
    Amy: createTheme("Amy", amy),
    BirdsOfParadise: createTheme("Birds of Paradise", birdsOfParadise),
    Blackboard: createTheme("Blackboard", blackboard),
    BrillianceBlack: createTheme("Brilliance Black", brillianceBlack),
    BrillianceDull: createTheme("Brilliance Dull", brillianceDull),
    ChromeDevTools: createTheme("Chrome DevTools", chromeDevTools),
    Clouds: createTheme("Clouds", clouds),
    CloudsMidnight: createTheme("Clouds Midnight", cloudsMidnight),
    Cobalt: createTheme("Cobalt", cobalt),
    Cobalt2: createTheme("Cobalt2", cobalt2),
    Dawn: createTheme("Dawn", dawn),
    DominionDay: createTheme("Dominion Day", dominionDay),
    Dracula: createTheme("Dracula", dracula),
    Dreamweaver: createTheme("Dreamweaver", dreamweaver),
    Eiffel: createTheme("Eiffel", eiffel),
    EspressoLibre: createTheme("Espresso Libre", espressoLibre),
    GitHub: createTheme("GitHub", gitHub),
    GitHubDark: createTheme("GitHub Dark", gitHubDark),
    GitHubLight: createTheme("GitHub Light", gitHubLight),
    IDLE: createTheme("IDLE", idle),
    idleFingers: createTheme("idleFingers", idleFingers),
    iPlastic: createTheme("iPlastic", iPlastic),
    Katzenmilch: createTheme("Katzenmilch", katzenmilch),
    krTheme: createTheme("krTheme", krTheme),
    KuroirTheme: createTheme("Kuroir Theme", kuroirTheme),
    LAZY: createTheme("LAZY", lazy),
    MagicWBAmiga: createTheme("MagicWB (Amiga)", magicWbAmiga),
    Merbivore: createTheme("Merbivore", merbivore),
    MerbivoreSoft: createTheme("Merbivore Soft", merbivoreSoft),
    monoindustrial: createTheme("monoindustrial", monoindustrial),
    Monokai: createTheme("Monokai", monokai),
    MonokaiBright: createTheme("Monokai Bright", monokaiBright),
    NightOwl: createTheme("Night Owl", nightOwl),
    Nord: createTheme("Nord", nord),
    OceanicNext: createTheme("Oceanic Next", oceanicNext),
    PastelsOnDark: createTheme("Pastels on Dark", pastelsOnDark),
    SlushAndPoppies: createTheme("Slush and Poppies", slushAndPoppies),
    SolarizedDark: createTheme("Solarized-dark", solarizedDark),
    SolarizedLight: createTheme("Solarized-light", solarizedLight),
    SpaceCadet: createTheme("SpaceCadet", spaceCadet),
    Sunburst: createTheme("Sunburst", sunburst),
    TextmateMacClassic: createTheme("Textmate (Mac Classic)", textmateMacClassic),
    themelist: createTheme("themelist", themelist),
    Tomorrow: createTheme("Tomorrow", tomorrow),
    TomorrowNight: createTheme("Tomorrow-Night", tomorrowNight),
    TomorrowNightBlue: createTheme("Tomorrow-Night-Blue", tomorrowNightBlue),
    TomorrowNightBright: createTheme("Tomorrow-Night-Bright", tomorrowNightBright),
    TomorrowNightEighties: createTheme("Tomorrow-Night-Eighties", tomorrowNightEighties),
    Twilight: createTheme("Twilight", twilight),
    UpstreamSunburst: createTheme("Upstream Sunburst", upstreamSunburst),
    VibrantInk: createTheme("Vibrant Ink", vibrantInk),
    XcodeDefault: createTheme("Xcode_default", xcodeDefault),
    Zenburnesque: createTheme("Zenburnesque", zenburnesque),
} as const;

export type ThemeName = keyof typeof THEMES;