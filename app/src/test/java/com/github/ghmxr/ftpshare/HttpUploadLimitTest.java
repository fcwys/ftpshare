package com.github.ghmxr.ftpshare;

import com.github.ghmxr.ftpshare.http.HttpSettings;
import org.junit.Test;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertThrows;

public class HttpUploadLimitTest {
    @Test public void blankInputRestoresDefaultTenGigabytes() {
        assertEquals(10_000_000_000L, HttpSettings.DEFAULT_UPLOAD_LIMIT_BYTES);
        assertEquals(10_000_000_000L, HttpSettings.parseUploadLimitBytes(""));
        assertEquals(10_000_000_000L, HttpSettings.parseUploadLimitBytes("   "));
        assertEquals(10_000_000_000L, HttpSettings.parseUploadLimitBytes(null));
    }

    @Test public void explicitValuesStillUseDecimalGigabytes() {
        assertEquals(0L, HttpSettings.parseUploadLimitBytes("0"));
        assertEquals(1_500_000_000L, HttpSettings.parseUploadLimitBytes("1.5"));
        assertEquals(123_000_000L, HttpSettings.parseUploadLimitBytes("0.123"));
        assertEquals(2_500_000_000L, HttpSettings.parseUploadLimitBytes(" 2.500 "));
    }

    @Test public void invalidValuesStillReject() {
        for (String value : new String[]{"-1", "1.2345", "abc", "1,5"}) {
            assertThrows(value, IllegalArgumentException.class, () -> HttpSettings.parseUploadLimitBytes(value));
        }
        assertThrows(ArithmeticException.class, () -> HttpSettings.parseUploadLimitBytes("99999999999999999999"));
    }
}
