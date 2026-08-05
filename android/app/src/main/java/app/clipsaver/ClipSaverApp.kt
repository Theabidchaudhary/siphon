package app.clipsaver

import android.app.Application
import app.clipsaver.di.AppContainer

/**
 * Application entry point. ClipSaver uses a hand-rolled composition root
 * ([AppContainer]) instead of a DI framework: the object graph is small,
 * construction is explicit and traceable, and builds stay free of annotation
 * processing. See docs/architecture.md ("Dependency injection").
 */
class ClipSaverApp : Application() {

    lateinit var container: AppContainer
        private set

    override fun onCreate() {
        super.onCreate()
        container = AppContainer(this)
    }
}
