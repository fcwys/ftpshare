package org.apache.ftpserver.command.impl.listing;

import org.apache.ftpserver.ftplet.FtpFile;

/**
 * 按显示隐藏文件设置过滤列表，同时保留可选过滤规则。
 */
public class VisibleFileFilter implements FileFilter {
    private static volatile boolean showHiddenFiles = false;
    private final FileFilter wrappedFilter;

    public static void setShowHiddenFiles(boolean show) {
        showHiddenFiles = show;
    }

    public VisibleFileFilter() {
        this(null);
    }

    public VisibleFileFilter(FileFilter wrappedFilter) {
        this.wrappedFilter = wrappedFilter;
    }

    @Override
    public boolean accept(FtpFile file) {
        return (showHiddenFiles || !file.isHidden())
                && (wrappedFilter == null || wrappedFilter.accept(file));
    }
}
