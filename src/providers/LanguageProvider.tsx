import { getObjectData, storeObjectData } from "@/hooks/useStorage";
import {
  ReactNode,
  createContext,
  useCallback,
  useEffect,
  useReducer,
} from "react";
import { TranslationService } from "@/localizations/translationService";
import { useRouter } from "next/router";

export type ILanguage = "en" | "de";
export type ILanguageDateCode = "en-US" | "de-AT";

export interface ILanguageState {
  direction: "ltr" | "rtl";
  language: ILanguage;
  languageCode: ILanguageDateCode;
}

const initialState: ILanguageState = {
  direction: "ltr",
  language: "de",
  languageCode: "de-AT",
};

export interface ILanguageProvider extends ILanguageState {
  switchLanguage: (language: ILanguage) => Promise<void>;
  t: (value: string) => string;
}

export interface ILanguageAction {
  type: "INITIAL" | "SWITCH";
  payload: ILanguageState;
}

export const LanguageContext = createContext<ILanguageProvider>({
  direction: "ltr",
  language: "de",
  languageCode: "de-AT",
  switchLanguage: (language: ILanguage) => Promise.resolve(),
  t: (value: string): string => {
    const translationService = new TranslationService("en");
    return translationService.translate(value);
  },
});

const reducer = (
  state: ILanguageState,
  action: ILanguageAction,
): ILanguageState => {
  if (action.type === "INITIAL" || action.type === "SWITCH") {
    return action.payload;
  }
  return state;
};

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  const router = useRouter();
  const locale = router.locale as ILanguage;
  const translationService = new TranslationService(state.language);

  const initialize = useCallback(async () => {
    // const storedData: ILanguageState = await getObjectData("language");
    if (locale) {
      dispatch({
        payload: {
          language: locale,
          direction: "ltr",
          languageCode: locale === "de" ? "de-AT" : "en-US",
        },
        type: "INITIAL",
      });
      translationService.loadTranslations(locale);
    } else {
      dispatch({
        payload: {
          direction: "ltr",
          language: "de",
          languageCode: "de-AT",
        },
        type: "INITIAL",
      });
      translationService.loadTranslations("de");
    }
  }, []);

  useEffect(() => {
    initialize();
  }, []);

  const switchLanguage = async (language: ILanguage) => {
    switch (language) {
      case "de":
        await storeObjectData("language", { language, direction: "ltr" });
        dispatch({
          type: "SWITCH",
          payload: {
            language,
            direction: "ltr",
            languageCode: "de-AT",
          },
        });
        break;
      case "en":
        await storeObjectData("language", { language, direction: "ltr" });
        dispatch({
          type: "SWITCH",
          payload: {
            language,
            direction: "ltr",
            languageCode: "en-US",
          },
        });
        break;
      default:
        await storeObjectData("language", { language, direction: "ltr" });
        dispatch({
          type: "SWITCH",
          payload: {
            language,
            direction: "ltr",
            languageCode: "en-US",
          },
        });
        break;
    }
    translationService.loadTranslations(language);
  };

  const t = (text: string) => {
    return translationService.translate(text);
  };

  return (
    <LanguageContext.Provider value={{ ...state, switchLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};
