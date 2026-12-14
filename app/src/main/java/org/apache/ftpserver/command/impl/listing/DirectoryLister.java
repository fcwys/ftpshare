package org.apache.ftpserver.command.impl.listing;

import org.apache.ftpserver.ftplet.FileSystemView;
import org.apache.ftpserver.ftplet.FtpException;
import org.apache.ftpserver.ftplet.FtpFile;

import java.io.IOException;
import java.util.Collections;
import java.util.List;

/** Keeps directory-first listing order and applies the app visibility setting, including LIST -a. */
public class DirectoryLister {
    public String listFiles(ListArgument argument, FileSystemView fileSystemView,
                            FileFormater formater) throws IOException {
        List<? extends FtpFile> files;
        try {
            FtpFile file = fileSystemView.getFile(argument.getFile());
            files = file.isFile() ? Collections.singletonList(file) : file.listFiles();
        } catch (FtpException e) {
            return "";
        }
        if (files == null) return "";

        FileFilter filter = new VisibleFileFilter();
        if (argument.getPattern() != null) {
            filter = new RegexFileFilter(argument.getPattern(), filter);
        }

        StringBuilder result = new StringBuilder();
        appendFiles(result, files, filter, formater, true);
        appendFiles(result, files, filter, formater, false);
        return result.toString();
    }

    private void appendFiles(StringBuilder result, List<? extends FtpFile> files,
                             FileFilter filter, FileFormater formater, boolean directories) {
        for (FtpFile file : files) {
            if (file != null && filter.accept(file) && file.isDirectory() == directories) {
                result.append(formater.format(file));
            }
        }
    }
}
