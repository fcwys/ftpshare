import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertTrue;

import java.lang.reflect.Proxy;
import org.apache.ftpserver.command.impl.listing.FileFilter;
import org.apache.ftpserver.command.impl.listing.VisibleFileFilter;
import org.apache.ftpserver.ftplet.FtpFile;
import org.junit.Test;
import org.junit.Before;
import org.junit.After;

public final class HiddenFileFilterRepro {
    @Before
    @After
    public void resetVisibility() {
        VisibleFileFilter.setShowHiddenFiles(false);
    }

    @Test
    public void defaultListingHidesHiddenFiles() {
        assertFalse(new VisibleFileFilter().accept(ftpFile(true)));
        assertTrue(new VisibleFileFilter().accept(ftpFile(false)));
    }

    @Test
    public void wrappedFilterIsStillApplied() {
        VisibleFileFilter.setShowHiddenFiles(true);
        FileFilter rejectAll = file -> false;

        assertFalse(new VisibleFileFilter(rejectAll).accept(ftpFile(true)));
    }

    @Test
    public void hidingFilesExcludesHiddenFilesButKeepsVisibleFiles() {
        VisibleFileFilter.setShowHiddenFiles(false);
        VisibleFileFilter filter = new VisibleFileFilter();

        assertFalse(filter.accept(ftpFile(true)));
        assertTrue(filter.accept(ftpFile(false)));
    }

    @Test
    public void changingSettingUpdatesExistingFilters() {
        VisibleFileFilter filter = new VisibleFileFilter();
        VisibleFileFilter.setShowHiddenFiles(false);
        assertFalse(filter.accept(ftpFile(true)));

        VisibleFileFilter.setShowHiddenFiles(true);
        assertTrue(filter.accept(ftpFile(true)));
    }

    @Test
    public void hidingFilesStillAppliesWrappedFilterToVisibleFiles() {
        VisibleFileFilter.setShowHiddenFiles(false);
        assertFalse(new VisibleFileFilter(file -> false).accept(ftpFile(false)));
    }

    private static FtpFile ftpFile(boolean hidden) {
        return (FtpFile) Proxy.newProxyInstance(
                HiddenFileFilterRepro.class.getClassLoader(),
                new Class<?>[]{FtpFile.class},
                (proxy, method, methodArgs) -> {
                    if ("isHidden".equals(method.getName())) {
                        return hidden;
                    }

                    Class<?> returnType = method.getReturnType();
                    if (returnType == boolean.class) return false;
                    if (returnType == int.class) return 0;
                    if (returnType == long.class) return 0L;
                    return null;
                });
    }
}
