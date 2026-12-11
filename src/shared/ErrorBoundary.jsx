import { Component } from "react";

export class ErrorBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (!this.state.failed) return this.props.children;

    return (
      <section role="alert">
        <h1 tabIndex={-1}>Что-то пошло не так</h1>
        <p>
          <a href="/">Перейти в каталог</a>
        </p>
        <button type="button" onClick={() => window.location.reload()}>
          Обновить страницу
        </button>
      </section>
    );
  }
}
