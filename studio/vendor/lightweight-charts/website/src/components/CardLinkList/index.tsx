// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import clsx from 'clsx';
import React from 'react';

import { default as CardLink, type CardLinkItem } from '../CardLink';

interface Props {
	className: string;
	items: CardLinkItem[];
	frontPage?: boolean;
}

export default function DocCardList({ items, className, frontPage = false }: Props): React.JSX.Element {
	return (
     <section className={clsx('row', className)}>
       {items.map((item: CardLinkItem, index: number) => (
         <article key={index} className="col col--6 margin-bottom--lg">
           <CardLink item={item} frontPage={frontPage}/>
         </article>
       ))}
     </section>
	);
}

