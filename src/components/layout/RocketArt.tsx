import './RocketArt.css'

/**
 * Decorative rocket scene for the preloader: drifting clouds, a rocket with
 * speed trails, and long streaks crossing the sky. Markup structure follows
 * the "RocketLoader" reference on 21st.dev; the CSS is original, flat and
 * palette-only. It fills its parent, which must be positioned.
 */
export function RocketArt() {
  return (
    <div className="loader-container" aria-hidden="true">
      <div className="clouds">
        <div className="cloud cloud1" />
        <div className="cloud cloud2" />
        <div className="cloud cloud3" />
        <div className="cloud cloud4" />
        <div className="cloud cloud5" />
      </div>
      <div className="loader">
        <span>
          <span />
          <span />
          <span />
          <span />
        </span>
        <div className="base">
          <span />
          <div className="face" />
        </div>
      </div>
      <div className="longfazers">
        <span />
        <span />
        <span />
        <span />
      </div>
    </div>
  )
}
