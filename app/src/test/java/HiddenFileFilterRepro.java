import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertTrue;

import java.lang.reflect.Proxy;
import org.apache.ftpserver.command.impl.listing.FileFilter;
import org.apache.ftpserver.command.impl.listing.VisibleFileFilter;
import org.apache.ftpserver.ftplet.FtpFile;
import org.junit.Test;

public final class HiddenFileFilterRepro {
    @Test
    public void defaultListingIncludesHiddenFiles() {
        assertTrue(new VisibleFileFilter().accept(ftpFile(true)));
    }

    @Test
    public void wrappedFilterIsStillApplied() {
        FileFilter rejectAll = file -> false;

        assertFalse(new VisibleFileFilter(rejectAll).accept(ftpFile(true)));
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
