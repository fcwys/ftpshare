import org.apache.ftpserver.command.impl.listing.DirectoryLister;
import org.apache.ftpserver.command.impl.listing.ListArgument;
import org.apache.ftpserver.command.impl.listing.VisibleFileFilter;
import org.apache.ftpserver.ftplet.FileSystemView;
import org.apache.ftpserver.ftplet.FtpFile;
import org.junit.After;
import org.junit.Before;
import org.junit.Test;

import java.lang.reflect.Proxy;
import java.util.Arrays;
import java.util.List;

import static org.junit.Assert.assertEquals;

public class DirectoryListingTest {
    private FileSystemView fileSystem;

    @Before
    public void setUp() {
        VisibleFileFilter.setShowHiddenFiles(false);
        List<FtpFile> files = Arrays.asList(file("visible.txt", false, false, null),
                file(".hidden.txt", true, false, null),
                file("folder", false, true, null), file(".folder", true, true, null));
        FtpFile root = file("/", false, true, files);
        fileSystem = (FileSystemView) Proxy.newProxyInstance(getClass().getClassLoader(),
                new Class<?>[]{FileSystemView.class}, (proxy, method, args) -> root);
    }

    @After
    public void tearDown() {
        VisibleFileFilter.setShowHiddenFiles(false);
    }

    @Test
    public void enabledListingIncludesHiddenFilesAndKeepsDirectoriesFirst() throws Exception {
        VisibleFileFilter.setShowHiddenFiles(true);
        assertEquals("folder\n.folder\nvisible.txt\n.hidden.txt\n", listing(null, new char[0]));
    }

    @Test
    public void disablingHiddenFilesFiltersBothFilesAndDirectories() throws Exception {
        VisibleFileFilter.setShowHiddenFiles(false);
        assertEquals("folder\nvisible.txt\n", listing(null, new char[0]));
    }

    @Test
    public void allOptionStillRespectsVisibilitySetting() throws Exception {
        VisibleFileFilter.setShowHiddenFiles(false);
        assertEquals("folder\nvisible.txt\n", listing(null, new char[]{'a'}));
        VisibleFileFilter.setShowHiddenFiles(true);
        assertEquals("folder\n.folder\nvisible.txt\n.hidden.txt\n", listing(null, new char[]{'a'}));
    }

    @Test
    public void wildcardFilteringWorksWithBothVisibilitySettings() throws Exception {
        VisibleFileFilter.setShowHiddenFiles(true);
        assertEquals("visible.txt\n.hidden.txt\n", listing("*.txt", new char[0]));
        VisibleFileFilter.setShowHiddenFiles(false);
        assertEquals("visible.txt\n", listing("*.txt", new char[]{'a'}));
    }

    private String listing(String pattern, char[] options) throws Exception {
        return new DirectoryLister().listFiles(new ListArgument("/", pattern, options),
                fileSystem, file -> file.getName() + "\n");
    }

    private FtpFile file(String name, boolean hidden, boolean directory, List<FtpFile> children) {
        return (FtpFile) Proxy.newProxyInstance(getClass().getClassLoader(),
                new Class<?>[]{FtpFile.class}, (proxy, method, args) -> {
                    switch (method.getName()) {
                        case "getName": return name;
                        case "isHidden": return hidden;
                        case "isDirectory": return directory;
                        case "isFile": return !directory;
                        case "listFiles": return children;
                        default: throw new UnsupportedOperationException(method.getName());
                    }
                });
    }
}
