import { useState } from 'react'
import { Toaster, toast } from 'popover-toast'
import type { ToasterProps } from 'popover-toast'
import 'popover-toast/toast.css'
import './App.css'

type ToastType = 'default' | 'success' | 'error' | 'warning' | 'info'

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

function failAfter(ms: number) {
  return new Promise<never>((_, reject) =>
    setTimeout(() => reject(new Error('Request failed')), ms),
  )
}

const POSITIONS: ToasterProps['position'][] = [
  'top-left',
  'top-center',
  'top-right',
  'bottom-left',
  'bottom-center',
  'bottom-right',
]

export default function App() {
  const [position, setPosition] = useState<ToasterProps['position']>('bottom-right')
  const [duration, setDuration] = useState(4000)

  function fireToast(type: ToastType) {
    const messages: Record<ToastType, string> = {
      default: 'This is a default toast notification',
      success: 'Operation completed successfully!',
      error: 'Something went wrong. Please try again.',
      warning: 'Proceed with caution — this action may have side effects.',
      info: 'Here is some useful information for you.',
    }
    if (type === 'default') {
      toast(messages[type])
    } else {
      toast[type](messages[type])
    }
  }

  function fireWithDescription(type: ToastType) {
    const options = {
      description: 'This is an optional description providing additional context.',
    }
    if (type === 'default') toast('Default toast with description', options)
    else toast[type](`${type.charAt(0).toUpperCase() + type.slice(1)} with description`, options)
  }

  function fireWithAction() {
    toast('File deleted', {
      action: {
        label: 'Undo',
        onClick: () => toast.success('Deletion undone!'),
      },
    })
  }

  function firePromiseSuccess() {
    toast.promise(sleep(2000), {
      loading: 'Uploading file…',
      success: 'File uploaded successfully!',
      error: 'Upload failed.',
    })
  }

  function firePromiseError() {
    toast.promise(failAfter(2000), {
      loading: 'Processing request…',
      success: 'Done!',
      error: (err) => `Error: ${err instanceof Error ? err.message : 'Unknown error'}`,
    })
  }

  function fireDismissAll() {
    toast.dismiss()
  }

  return (
    <div className="app">
      <header className="header">
        <h1 className="title">popover-toast</h1>
        <p className="subtitle">
          Zero-dependency toast using <code>Popover API</code> + CSS Anchor Positioning
        </p>
        <div className="badges">
          <span className="badge">Zero deps</span>
          <span className="badge">React 18+</span>
          <span className="badge">CSS animations</span>
          <span className="badge">Popover API</span>
        </div>
      </header>

      <main className="main">
        {/* Controls */}
        <section className="section">
          <h2 className="section-title">Configuration</h2>
          <div className="controls">
            <div className="control-group">
              <label className="control-label">Position</label>
              <div className="position-grid">
                {POSITIONS.map((pos) => (
                  <button
                    key={pos}
                    className={`pos-btn ${position === pos ? 'pos-btn--active' : ''}`}
                    onClick={() => setPosition(pos)}
                  >
                    {pos}
                  </button>
                ))}
              </div>
            </div>
            <div className="control-group">
              <label className="control-label">
                Duration: <strong>{duration === Infinity ? '∞' : `${duration}ms`}</strong>
              </label>
              <input
                type="range"
                min={1000}
                max={8000}
                step={500}
                value={duration}
                onChange={(e) => setDuration(Number(e.target.value))}
                className="slider"
              />
            </div>
          </div>
        </section>

        {/* Toast types */}
        <section className="section">
          <h2 className="section-title">Toast Types</h2>
          <div className="button-grid">
            {(['default', 'success', 'error', 'warning', 'info'] as ToastType[]).map((type) => (
              <button
                key={type}
                className={`btn btn--${type}`}
                onClick={() => fireToast(type)}
              >
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </button>
            ))}
          </div>
        </section>

        {/* With description */}
        <section className="section">
          <h2 className="section-title">With Description</h2>
          <div className="button-grid">
            {(['default', 'success', 'error', 'warning', 'info'] as ToastType[]).map((type) => (
              <button
                key={type}
                className={`btn btn--${type}`}
                onClick={() => fireWithDescription(type)}
              >
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </button>
            ))}
          </div>
        </section>

        {/* Special */}
        <section className="section">
          <h2 className="section-title">Special</h2>
          <div className="button-grid">
            <button className="btn btn--default" onClick={fireWithAction}>
              With Action (Undo)
            </button>
            <button className="btn btn--info" onClick={firePromiseSuccess}>
              Promise (success)
            </button>
            <button className="btn btn--error" onClick={firePromiseError}>
              Promise (error)
            </button>
            <button className="btn btn--warning" onClick={fireDismissAll}>
              Dismiss All
            </button>
          </div>
        </section>

        {/* Browser support note */}
        <section className="section section--info">
          <h2 className="section-title">Browser API Support</h2>
          <div className="support-table">
            <div className="support-row">
              <code>popover="manual"</code>
              <span>Chrome 114+, Safari 17+, Firefox 125+</span>
            </div>
            <div className="support-row">
              <code>CSS Anchor Positioning</code>
              <span>Chrome 125+ (with @supports fallback)</span>
            </div>
            <div className="support-row">
              <code>@starting-style</code>
              <span>Chrome 117+, Safari 17.5+</span>
            </div>
          </div>
        </section>
      </main>

      <Toaster position={position} duration={duration} />
    </div>
  )
}
