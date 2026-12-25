import { useState } from 'react';
import type { AppLang, HomeDishItem, MomentId } from './homeTypes';
import { WelcomeSection } from './WelcomeSection';
import { MyMomentSection } from './MyMomentSection';
import { QuickActions } from './QuickActions';
import { TodaySpecialSection } from './TodaySpecialSection';
import { HomeFooter } from './HomeFooter';

interface HomePageProps {
  lang: AppLang;
  userName?: string | null;
  dishes: HomeDishItem[];
  onChangeLang: (lang: AppLang) => void;
  onViewMenu: () => void;
  onOrderFood: () => void;
  onMyOrders: () => void;
  onFavorites: () => void;
  onContact: () => void;
  onSelectDish?: (dish: HomeDishItem) => void;
}

export function HomePage(props: HomePageProps) {
  const [moment, setMoment] = useState<MomentId | null>(null);

  return (
    <div className="space-y-4">
      <WelcomeSection
        lang={props.lang}
        userName={props.userName}
        onChangeLang={props.onChangeLang}
      />
      <MyMomentSection lang={props.lang} value={moment} onChange={setMoment} />
      <QuickActions
                lang={props.lang}
        onViewMenu={props.onViewMenu}
        onOrderFood={props.onOrderFood}
        onMyOrders={props.onMyOrders}
        onFavorites={props.onFavorites}
        onContact={props.onContact}
      />
           <TodaySpecialSection
        lang={props.lang}
        dishes={props.dishes}
        onSelectDish={props.onSelectDish ?? props.onOrderFood}
        onViewAll={props.onViewMenu}
      />
      
    </div>
  );
}
