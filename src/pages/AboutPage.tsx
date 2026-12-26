export function AboutPage() {
  return (
    <section>
      <h1>About</h1>
      <p>
        A small Mini-shop built with React, TypeScript, Redux Toolkit (with RTK Query for the
        FakeStore API), React Router, and React Context.
      </p>
      <h2>Theme vs cart</h2>
      <p>
        Theme lives in Context because it changes rarely and is needed across the whole app, while
        Context re-renders every subscribed component on any value change. The cart lives in the
        store so components can select only the value they use and re-render individually when that
        value changes.
      </p>
    </section>
  );
}
