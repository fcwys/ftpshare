package org.apache.ftpserver.command.impl.listing;

import org.apache.ftpserver.ftplet.FtpFile;

/**
 * 保留可选过滤规则，同时让 LIST、NLST 和 MLSD 默认返回隐藏文件。
 */
public class VisibleFileFilter implements FileFilter {
    private final FileFilter wrappedFilter;

    public VisibleFileFilter() {
        this(null);
    }

    public VisibleFileFilter(FileFilter wrappedFilter) {
        this.wrappedFilter = wrappedFilter;
    }

    @Override
    public boolean accept(FtpFile file) {
        return wrappedFilter == null || wrappedFilter.accept(file);
    }
}
