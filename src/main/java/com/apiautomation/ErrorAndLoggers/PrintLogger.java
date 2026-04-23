package main.java.com.apiautomation.ErrorAndLoggers;

import java.io.PrintWriter;
import java.io.StringWriter;
import java.io.Writer;

public class PrintLogger {

    public static String getStackTrace(Exception ex){
        Writer writer=new StringWriter();
        PrintWriter pw=new PrintWriter(writer);
        ex.printStackTrace(pw);
        return writer.toString();
    }


    public static String getStackTrace(AlertError ex){
        Writer writer=new StringWriter();
        PrintWriter pw=new PrintWriter(writer);
        ex.printStackTrace(pw);
        return writer.toString();
    }
}
