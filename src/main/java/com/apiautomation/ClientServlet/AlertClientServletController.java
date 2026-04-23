package main.java.com.apiautomation.ClientServlet;

import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.util.logging.Level;
import java.util.logging.Logger;
import main.java.com.apiautomation.ErrorAndLoggers.AlertError;
import main.java.com.apiautomation.ErrorAndLoggers.AlertErrorCode;


public class AlertClientServletController {

    public static final Logger logger=Logger.getLogger(AlertClientServletController.class.getName());

    public HttpServletRequest req;
    public HttpServletResponse res;

    public AlertClientServletController(HttpServletRequest req, HttpServletResponse res){
        this.req=req;
        this.res=res;
    }

    public String getAction(HttpServletRequest req){
        logger.log(Level.INFO,"Request URI {0} ", this.req.getRequestURI());
        String reqURI[]= req.getRequestURI().split("/");
        return reqURI[reqURI.length-1];
    }

    public String getParamter(String key) throws AlertError {
        String val=req.getParameter(key);
        if(val==null || "".equalsIgnoreCase(val)){
            throw new AlertError(AlertErrorCode.NO_REQIRES_PARAMETER);
        }
        return val;
    }

    public String getDefaultParameter(String key,String defaultValue){
        String val=req.getParameter(key);
        if(val==null || "".equalsIgnoreCase(val)){
            return defaultValue;
        }
        return val;
    }
}
