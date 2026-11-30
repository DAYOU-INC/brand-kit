/** 纵向或横向排列子元素，间距只能取令牌档位 1、2、3、4、6、8。页面里不写 margin、padding，用它排版。 */
export function Stack({ direction = 'column', gap = 4, justify, children }) {
  const cls = ['ui-stack', direction === 'row' && 'ui-stack--row', `ui-gap-${gap}`, justify && `ui-stack--${justify}`].filter(Boolean).join(' ');
  return <div className={cls}>{children}</div>;
}

/** 页面外框：统一页边距和底色。每个页面最外层用它。 */
export function Page({ children }) {
  return <div className="ui-root ui-page">{children}</div>;
}

/** 页面标题区：每页一个。actions 里最多放一个主按钮（UED-07）。 */
export function PageHeader({ title, description, actions }) {
  return (
    <header className="ui-page-header">
      <div>
        <h1 className="ui-page-header__title">{title}</h1>
        {description && <p className="ui-page-header__desc">{description}</p>}
      </div>
      {actions && <Stack direction="row" gap={2}>{actions}</Stack>}
    </header>
  );
}

/** 卡片：把一组相关内容框在一起，比如筛选条件、表单的一节。 */
export function Card({ title, children }) {
  return (
    <section className="ui-card">
      {title && <h2 className="ui-card__title">{title}</h2>}
      {children}
    </section>
  );
}
