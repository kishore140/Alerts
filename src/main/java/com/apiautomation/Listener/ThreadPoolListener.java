package main.java.com.apiautomation.Listener;

import main.java.com.apiautomation.ErrorAndLoggers.PrintLogger;
import org.json.simple.JSONObject;
import org.json.simple.parser.JSONParser;

import javax.servlet.ServletContextEvent;
import javax.servlet.ServletContextListener;
import java.io.FileReader;
import java.util.HashMap;
import java.util.Map;
import java.util.concurrent.Executors;
import java.util.concurrent.ScheduledExecutorService;
import java.util.logging.Level;
import java.util.logging.Logger;

public class ThreadPoolListener implements ServletContextListener {

    public static final Logger logger=Logger.getLogger(ThreadPoolListener.class.getName());

    public static final Map<String, ScheduledExecutorService> threadMap=new HashMap<>();


    public static JSONObject threadObj=null;


    static{
        try(FileReader file=new FileReader("/edrfgtyhj/rgtyhju")){
            JSONParser parser=new JSONParser();
            threadObj=(JSONObject) parser.parse(file);
        }
        catch (Exception ex){
            logger.log(Level.INFO,"Exception while Parsing threadconfig.json file {0} ", PrintLogger.getStackTrace(ex));
        }
    }

    @Override
    public void contextInitialized(ServletContextEvent sce) {
        try{
            logger.log(Level.INFO,"This method executed while tomcat server starting");
            logger.log(Level.INFO,"Thread size {0} ",threadObj.size());
            for(int i=0;i<threadObj.size();i++){
                JSONObject object=(JSONObject) threadObj.get(i+"");
                int threadSize=(int)object.get("threadCount");
                logger.log(Level.INFO,"Thread Pool Name -> {0} and Thread Pool Size -> {1} ",new Object[]{(String) threadObj.get("threadPoolName"),(int)object.get("threadCount")});
                ScheduledExecutorService es= Executors.newScheduledThreadPool(threadSize);
                threadMap.put((String) threadObj.get("threadPoolName"),es);
            }
        }
        catch (Exception ex){
            logger.log(Level.INFO,"Stack Trace {0} ",PrintLogger.getStackTrace(ex));
        }
    }
}
